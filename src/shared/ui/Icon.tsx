import type { ReactNode } from 'react'

const shapes = {
  camera: (
    <>
      <path d="M4 8h3l2-3h6l2 3h3a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9a1 1 0 0 1 1-1Z" />
      <circle cx="12" cy="13" r="3.5" />
    </>
  ),
  gallery: (
    <>
      <rect x="3" y="4" width="18" height="16" rx="3" />
      <circle cx="8.5" cy="9.5" r="1.5" />
      <path d="m21 15-5-5L6 20" />
    </>
  ),
  search: (
    <>
      <circle cx="11" cy="11" r="7" />
      <path d="m20 20-4-4" />
    </>
  ),
  close: <path d="M6 6l12 12M18 6 6 18" />,
  check: <path d="m5 12.5 4.5 4.5L19 7.5" />,
  back: <path d="m15 6-6 6 6 6" className="rtl:-scale-x-100 origin-center" />,
  forward: <path d="m9 6 6 6-6 6" className="rtl:-scale-x-100 origin-center" />,
  clock: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" />
    </>
  ),
  edit: <path d="M4 20h4L19 9l-4-4L4 16v4Zm9-13 4 4" />,
  minus: <path d="M5 12h14" />,
  plus: <path d="M5 12h14M12 5v14" />,
  note: <path d="M5 4h14v10l-6 6H5V4Zm14 10h-6v6" />,
  scissors: (
    <>
      <circle cx="6" cy="6" r="3" />
      <circle cx="6" cy="18" r="3" />
      <path d="M20 4 8.2 15.8M14.5 14.5 20 20M8.2 8.2 12 12" />
    </>
  ),
  clipper: <path d="M7 9h10l-1 11a1 1 0 0 1-1 1H9a1 1 0 0 1-1-1L7 9Zm0 0V5m3.3 4V5m3.4 4V5M17 9V5m-5 8v3" />,
  settings: (
    <>
      <path d="M4 8h9m6 0h1M4 16h1m6 0h9" />
      <circle cx="16" cy="8" r="3" />
      <circle cx="8" cy="16" r="3" />
    </>
  ),
  share: <path d="M12 15V3M8 7l4-4 4 4M7 11H5v10h14V11h-2" />,
  addSquare: (
    <>
      <rect x="4" y="4" width="16" height="16" rx="4" />
      <path d="M8 12h8M12 8v8" />
    </>
  ),
  menu: <path d="M12 5h.01M12 12h.01M12 19h.01" />,
  save: <path d="M12 4v11m-4-4 4 4 4-4M5 20h14" />,
  restore: <path d="M12 15V4M8 8l4-4 4 4M5 20h14" />,
} satisfies Record<string, ReactNode>

export type IconName = keyof typeof shapes

/** Decorative only: the button or text around it must carry the meaning. */
export function Icon({ name, className = 'size-6' }: { name: IconName; className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      className={`shrink-0 fill-none stroke-current stroke-2 ${className}`}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {shapes[name]}
    </svg>
  )
}
