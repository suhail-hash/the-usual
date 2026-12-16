import { useEffect, useRef, type ReactNode } from 'react'
import { t } from '../i18n/t'

interface Props {
  title: string
  open: boolean
  onClose: () => void
  closeLabel?: string
  children: ReactNode
}

/** A panel from the bottom edge. The browser's own <dialog> handles focus and the Escape key. */
export function Sheet({ title, open, onClose, closeLabel = t('cancel'), children }: Props) {
  const ref = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    const dialog = ref.current
    if (open && !dialog?.open) dialog?.showModal()
    if (!open) dialog?.close()
  }, [open])

  return (
    <dialog
      ref={ref}
      aria-label={title}
      onClose={onClose}
      onClick={(event) => event.target === ref.current && onClose()}
      className="sheet mx-auto mt-auto mb-0 w-full max-w-md rounded-t-[1.875rem] bg-bg text-ink backdrop:bg-green-900/55"
    >
      <div className="grid gap-3 px-5 pt-6 pb-[calc(1rem+env(safe-area-inset-bottom))]">
        <h2 className="text-2xl">{title}</h2>
        {children}
        <button type="button" onClick={onClose} className="min-h-12 font-semibold text-green-600">
          {closeLabel}
        </button>
      </div>
    </dialog>
  )
}
