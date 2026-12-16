export interface Box {
  top: number
  left: number
  width: number
  height: number
}

const GAP = 16
const ROOM = 210 // Enough for the tallest bubble.

/** Puts the bubble below its target if it fits there, else above, else at the bottom of the screen. */
export function placeBubble(target: Box, screenHeight: number): { top?: number; bottom?: number; arrow?: 'up' | 'down' } {
  const end = target.top + target.height
  if (screenHeight - end >= ROOM) return { top: end + GAP, arrow: 'up' }
  if (target.top >= ROOM) return { bottom: screenHeight - target.top + GAP, arrow: 'down' }
  return { bottom: GAP }
}
