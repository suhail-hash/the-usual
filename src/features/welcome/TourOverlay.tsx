import { useEffect, useRef, useState } from 'react'
import { useNavigate } from 'react-router'
import { t } from '../../shared/i18n/t'
import { placeBubble } from './placeBubble'
import { endTour, useTourRunning } from './tourState'
import { TOUR } from './tourSteps'
import { useTarget } from './useTarget'

export function TourOverlay() {
  return useTourRunning() ? <RunningTour /> : null
}

/** Darkens the app, points at one real button at a time, and lets only that button be tapped. */
function RunningTour() {
  const [index, setIndex] = useState(0)
  const step = TOUR[index]!
  const isLast = index === TOUR.length - 1
  const box = useTarget(step.target)
  const bubble = useRef<HTMLDivElement>(null)
  const navigate = useNavigate()

  useEffect(() => {
    if (step.path) navigate(step.path)
  }, [step, navigate])

  useEffect(() => {
    function handleClick(event: MouseEvent) {
      const tapped = event.target as Element
      if (bubble.current?.contains(tapped)) return
      const target = document.querySelector(step.target)
      // Without a target, for example after an error, the app stays usable.
      if (!target) return
      if (step.tap && target.contains(tapped)) return setIndex((current) => current + 1)
      event.preventDefault()
      event.stopPropagation()
    }
    // "true" hears the tap before the app does, so it can be held back.
    window.addEventListener('click', handleClick, true)
    return () => window.removeEventListener('click', handleClick, true)
  }, [step])

  function finish() {
    navigate('/')
    void endTour().catch((error: unknown) => console.error('Could not remove the samples', error))
  }

  const screenWidth = document.documentElement.clientWidth
  const bubbleWidth = Math.min(408, screenWidth - 40)
  const place = box ? placeBubble(box, innerHeight) : { bottom: 16 }
  const arrowAt = box && box.left + box.width / 2 - (screenWidth - bubbleWidth) / 2

  return (
    <>
      {box && (
        <div
          aria-hidden="true"
          className="pointer-events-none fixed z-40 rounded-[1.375rem] shadow-[0_0_0_200vmax_rgb(11_51_37/0.72)]"
          style={box}
        >
          <span className={`absolute inset-0 rounded-[inherit] border-3 border-mint ${step.tap ? 'pulse' : ''}`} />
        </div>
      )}
      <div
        ref={bubble}
        role="dialog"
        aria-label={t('guide.open')}
        className="fixed inset-x-0 z-50 mx-auto"
        style={{ top: place.top, bottom: place.bottom, width: bubbleWidth }}
      >
        {place.arrow && arrowAt !== undefined && (
          <span
            aria-hidden="true"
            className={`absolute size-5 rotate-45 rounded-sm bg-white ${place.arrow === 'up' ? '-top-2' : '-bottom-2'}`}
            style={{ left: Math.min(bubbleWidth - 44, Math.max(24, arrowAt - 10)) }}
          />
        )}
        <div key={index} className="appear relative rounded-3xl bg-white p-4 shadow-xl">
          {box && (
            <p aria-live="polite" className="text-lg leading-snug">
              {t(step.text)}
            </p>
          )}
          <div className="mt-1 flex min-h-11 items-center justify-between gap-3">
            <span className="text-sm text-muted">
              {index + 1} / {TOUR.length}
            </span>
            <span className="flex items-center gap-2">
              {!isLast && (
                <button type="button" onClick={finish} className="min-h-11 px-2 font-semibold text-muted">
                  {t('tour.end')}
                </button>
              )}
              {box && !step.tap && (
                <button
                  type="button"
                  onClick={() => (isLast ? finish() : setIndex(index + 1))}
                  className="min-h-11 rounded-full bg-green-600 px-5 font-semibold text-white active:scale-97"
                >
                  {isLast ? t('done') : t('guide.next')}
                </button>
              )}
            </span>
          </div>
        </div>
      </div>
    </>
  )
}
