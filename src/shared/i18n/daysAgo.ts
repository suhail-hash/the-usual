import { getLocale } from './language'

/** "Today", "Yesterday", "4 days ago", "3 weeks ago", to stand on its own. */
export function daysAgo(time: number, now = Date.now()): string {
  const text = daysAgoInText(time, now)
  return text.charAt(0).toUpperCase() + text.slice(1)
}

/** The same for the middle of a sentence. Counts calendar days, not 24-hour blocks. */
export function daysAgoInText(time: number, now = Date.now()): string {
  const relative = new Intl.RelativeTimeFormat(getLocale(), { numeric: 'auto' })
  const days = Math.round((startOfDay(now) - startOfDay(time)) / 86_400_000)
  if (days < 7) return relative.format(-days, 'day')
  if (days < 60) return relative.format(-Math.floor(days / 7), 'week')
  return relative.format(-Math.floor(days / 30), 'month')
}

function startOfDay(time: number) {
  return new Date(time).setHours(0, 0, 0, 0)
}
