const relative = new Intl.RelativeTimeFormat('en', { numeric: 'auto' })

/** "Today", "Yesterday", "4 days ago", "3 weeks ago". Counts calendar days, not 24-hour blocks. */
export function daysAgo(time: number, now = Date.now()): string {
  const days = Math.round((startOfDay(now) - startOfDay(time)) / 86_400_000)
  if (days < 7) return capitalise(relative.format(-days, 'day'))
  if (days < 60) return capitalise(relative.format(-Math.floor(days / 7), 'week'))
  return capitalise(relative.format(-Math.floor(days / 30), 'month'))
}

function startOfDay(time: number) {
  return new Date(time).setHours(0, 0, 0, 0)
}

function capitalise(text: string) {
  return text.charAt(0).toUpperCase() + text.slice(1)
}
