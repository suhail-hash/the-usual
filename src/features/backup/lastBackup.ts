const KEY = 'last-backup-at'

/** Remembered per phone, and on purpose not part of the backup itself. */
export function getLastBackup(): number | undefined {
  return Number(localStorage.getItem(KEY)) || undefined
}

export function rememberBackup() {
  localStorage.setItem(KEY, String(Date.now()))
}
