import type { ReactNode } from 'react'

/** Keeps the main button within reach of the thumb, however long the page is. */
export function BottomBar({ children }: { children: ReactNode }) {
  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-0 z-10 bg-linear-to-t from-bg from-55% to-transparent pt-10 pb-[calc(1.25rem+env(safe-area-inset-bottom))]">
      <div className="pointer-events-auto mx-auto grid max-w-md gap-3 px-5">{children}</div>
    </div>
  )
}
