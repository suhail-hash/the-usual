import { db, isSample } from '../../shared/db/db'
import { packPhoto, unpackPhoto } from '../../shared/photos/photoRepo'
import { writeBackup, type BackupData } from './backupFile'
import { whatIsMissing } from './backupRules'

/** Puts everything on this phone into one file. */
export async function createBackup(): Promise<Blob> {
  const [clients, cuts, photos] = await db.transaction('r', db.clients, db.cuts, db.photos, () =>
    Promise.all([db.clients.toArray(), db.cuts.toArray(), db.photos.toArray()]),
  )
  // Sample clients are only for trying the app, so they stay out.
  const real = {
    savedAt: Date.now(),
    clients: clients.filter((client) => !isSample(client.id)),
    cuts: cuts.filter((cut) => !isSample(cut.clientId)),
    photos: photos.map(unpackPhoto),
  }
  return writeBackup({ ...real, ...whatIsMissing(real, { clientIds: new Set(), cutIds: new Set() }) })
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
      await db.photos.bulkPut(await Promise.all(missing.photos.slice(i, i + 20).map(packPhoto)))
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
