import { useEffect, useState } from 'react'
import type { Box } from './placeBubble'

const EDGE = 6

/** Follows an element on the screen: while it loads, scrolls or moves. Undefined while it isn't there. */
export function useTarget(selector: string): Box | undefined {
  const [box, setBox] = useState<Box>()

  useEffect(() => {
    let frame = 0
    let found: Element | null = null
    let last = ''

    function follow() {
      const element = document.querySelector(selector)
      if (element && element !== found) element.scrollIntoView({ block: 'center', behavior: 'instant' })
      found = element
      const next = element ? measure(element) : undefined
      // Only tell React when something moved, not 60 times a second.
      const key = JSON.stringify(next) ?? ''
      if (key !== last) setBox(next)
      last = key
      frame = requestAnimationFrame(follow)
    }

    setBox(undefined)
    follow()
    return () => cancelAnimationFrame(frame)
  }, [selector])

  return box
}

function measure(element: Element): Box {
  const { top, left, right, bottom } = element.getBoundingClientRect()
  const start = Math.max(EDGE, Math.round(top) - EDGE)
  const end = Math.min(innerHeight - EDGE, Math.round(bottom) + EDGE)
  return { top: start, height: Math.max(0, end - start), left: Math.round(left) - EDGE, width: Math.round(right - left) + 2 * EDGE }
}
