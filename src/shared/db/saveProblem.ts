import { t } from '../i18n/t'

/** Says why saving failed. Only blames storage when the phone really said it was full. */
export function saveProblem(error: unknown): string {
  // Dexie wraps the phone's own error, so look inside as well.
  const inner = (error as { inner?: unknown } | null)?.inner
  const errors = [error, inner].filter((one) => one instanceof Error || one instanceof DOMException)
  if (errors.some((one) => one.name === 'QuotaExceededError')) return t('save.full')
  const cause = errors.at(-1)
  return t('save.failed', { detail: cause ? `${cause.name}: ${cause.message}` : String(error) })
}
