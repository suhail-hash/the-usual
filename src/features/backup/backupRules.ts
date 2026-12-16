import type { Client } from '../../shared/db/db'
import type { BackupData } from './backupFile'

const REMIND_AFTER_DAYS = 14

/** Restoring only adds. Whatever is already on the phone stays as it is, even if the backup differs. */
export function whatIsMissing(backup: BackupData, here: { clientIds: Set<string>; cutIds: Set<string> }) {
  const clients = backup.clients.filter((client) => !here.clientIds.has(client.id))
  const cuts = backup.cuts.filter((cut) => !here.cutIds.has(cut.id))
  const wanted = new Set([
    ...clients.map((client) => client.photoId),
    ...cuts.flatMap((cut) => Object.values(cut.photoIds)),
  ])
  return { clients, cuts, photos: backup.photos.filter((photo) => wanted.has(photo.id)) }
}

/** True two weeks after the last backup, or after the first client if there never was one. */
export function needsBackup(clients: Client[], lastBackupAt: number | undefined, now = Date.now()): boolean {
  if (clients.length === 0) return false
  const since = lastBackupAt ?? Math.min(...clients.map((client) => client.createdAt))
  return now - since > REMIND_AFTER_DAYS * 86_400_000
}
