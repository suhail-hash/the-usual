const short = new Intl.DateTimeFormat('en', { day: 'numeric', month: 'short' })
const long = new Intl.DateTimeFormat('en', { day: 'numeric', month: 'short', year: 'numeric' })

/** Leaves the year out when it is this year. */
export function formatDate(time: number, now = Date.now()): string {
  const sameYear = new Date(time).getFullYear() === new Date(now).getFullYear()
  return (sameYear ? short : long).format(time)
}
