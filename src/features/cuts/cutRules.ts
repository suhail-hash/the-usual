import { SIDES, type Cut, type Side } from '../../shared/db/db'

/** Plain rules: no screens and no database, so they are easy to test. */

const DAY = 86_400_000

export function newestFirst(cuts: Cut[]): Cut[] {
  return [...cuts].sort((a, b) => b.date - a.date)
}

/** The usual number of days between visits, or undefined before the second visit. */
export function visitInterval(cuts: Cut[]): number | undefined {
  const dates = cuts.map((cut) => cut.date).sort((a, b) => a - b)
  const gaps = dates.slice(1).map((date, i) => Math.round((date - dates[i]!) / DAY)).filter((days) => days > 0)
  // The middle gap, so one long holiday does not distort the answer.
  return gaps.sort((a, b) => a - b)[Math.floor(gaps.length / 2)]
}

export interface Visitor {
  lastCutAt?: number
  intervalDays?: number
}

/** The visitor closest to their due date, if anyone is within a third of their interval of it. */
export function probablyNext<T extends Visitor>(visitors: T[], now = Date.now()): T | undefined {
  let best: { visitor: T; distance: number } | undefined
  for (const visitor of visitors) {
    if (!visitor.lastCutAt || !visitor.intervalDays) continue
    const days = (now - visitor.lastCutAt) / DAY
    const distance = Math.abs(days / visitor.intervalDays - 1)
    if (distance <= 1 / 3 && (!best || distance < best.distance)) best = { visitor, distance }
  }
  return best?.visitor
}

export interface SidePhoto {
  photoId: string
  /** Set when the photo comes from another visit than the usual. */
  takenAt?: number
}

/** The usual's own photos. Missing sides are filled with the newest photo from another visit. */
export function photosForUsual(usual: Cut, cuts: Cut[]): Partial<Record<Side, SidePhoto>> {
  const others = newestFirst(cuts.filter((cut) => cut.id !== usual.id))
  const photos: Partial<Record<Side, SidePhoto>> = {}
  for (const side of SIDES) {
    const own = usual.photoIds[side]
    const other = others.find((cut) => cut.photoIds[side])
    if (own) photos[side] = { photoId: own }
    else if (other) photos[side] = { photoId: other.photoIds[side]!, takenAt: other.date }
  }
  return photos
}

/**
 * Places photos on sides: the tapped side first, then the empty ones in order.
 * "next" is the side still waiting for a photo, if there is one.
 */
export function spreadOverSides<T>(photos: T[], tapped: Side, filled: Side[]): { placed: [Side, T][]; next?: Side } {
  const free = [tapped, ...SIDES.filter((side) => side !== tapped && !filled.includes(side))]
  return { placed: photos.slice(0, free.length).map((photo, i) => [free[i]!, photo]), next: free[photos.length] }
}
