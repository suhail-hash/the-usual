import { db, type Photo } from '../../shared/db/db'
import { writeBackup, type BackupData } from './backupFile'
import { whatIsMissing } from './backupRules'

/** Puts everything on this phone into one file. */
export async function createBackup(): Promise<Blob> {
  const [clients, cuts, photos] = await db.transaction('r', db.clients, db.cuts, db.photos, () =>
    Promise.all([db.clients.toArray(), db.cuts.toArray(), db.photos.toArray()]),
  )
  return writeBackup({ savedAt: Date.now(), clients, cuts, photos })
}

export { readBackup } from './backupFile'

/** Adds what is missing here and returns how many clients and cuts that was. */
export async function restoreBackup(backup: BackupData) {
  const missing = whatIsMissing(backup, {
    clientIds: new Set(await db.clients.toCollection().primaryKeys()),
    cutIds: new Set(await db.cuts.toCollection().primaryKeys()),
  })
  const photoIds = missing.photos.map((photo) => photo.id)
  try {
    // Photos go first and in small groups, because all at once could fill the phone's memory.
    for (let i = 0; i < missing.photos.length; i += 20) {
      await db.photos.bulkPut(await Promise.all(missing.photos.slice(i, i + 20).map(copyOutOfFile)))
    }
    await db.transaction('rw', db.clients, db.cuts, async () => {
      await db.clients.bulkAdd(missing.clients)
      await db.cuts.bulkAdd(missing.cuts)
    })
  } catch (error) {
    await db.photos.bulkDelete(photoIds) // Leave nothing half-restored behind.
    throw error
  }
  return { clients: missing.clients.length, cuts: missing.cuts.length }
}

/** The images still point into the chosen file. Copies keep working after that file is gone. */
async function copyOutOfFile({ id, full, thumb }: Photo): Promise<Photo> {
  const copy = async (image: Blob) => new Blob([await image.arrayBuffer()], { type: image.type })
  return { id, full: await copy(full), thumb: await copy(thumb) }
}
