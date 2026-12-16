import { t } from '../i18n/t'

/** Says why saving failed. Only blames storage when the phone really said it was full. */
export function saveProblem(error: unknown): string {
  // Dexie wraps the phone's own error, so look inside as well.
  const inner = (error as { inner?: unknown } | null)?.inner
  const errors = [error, inner].filter((one) => one instanceof Error || one instanceof DOMException)
  const full = errors.find((one) => one.name === 'QuotaExceededError')
  const cause = full ?? errors.at(-1)
  // The version and the phone's own words make a screenshot enough to find the problem.
  const detail = `${cause ? `${cause.name}: ${cause.message}` : String(error)}, ${__APP_VERSION__}`
  return full ? t('save.full', { detail }) : t('save.failed', { detail })
}
