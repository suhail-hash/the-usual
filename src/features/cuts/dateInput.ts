/** Dates as <input type="date"> wants them, in the phone's own time zone. */
export function toDateInput(time: number): string {
  const date = new Date(time)
  const two = (part: number) => String(part).padStart(2, '0')
  return `${date.getFullYear()}-${two(date.getMonth() + 1)}-${two(date.getDate())}`
}

/** Midday, so a clock change never moves a cut to another day. */
export function fromDateInput(text: string): number {
  return new Date(`${text}T12:00`).getTime()
}
