import { useEffect, useRef } from 'react'
import { t } from '../../../shared/i18n/t'
import { SavedPhoto } from '../../../shared/photos/SavedPhoto'
import { Icon } from '../../../shared/ui/Icon'

export interface ViewerPhoto {
  id: string
  label: string
}

interface Props {
  name: string
  photos: ViewerPhoto[]
  /** Which photo to open on. The viewer is closed while this is undefined. */
  start?: number
  onClose: () => void
}

/** Photos filling the screen. Swipe sideways to see the others. */
export function PhotoViewer({ name, photos, start, onClose }: Props) {
  const dialog = useRef<HTMLDialogElement>(null)
  const list = useRef<HTMLUListElement>(null)

  useEffect(() => {
    if (start === undefined) return dialog.current?.close()
    dialog.current?.showModal()
    list.current?.children[start]?.scrollIntoView({ behavior: 'instant', inline: 'center', block: 'nearest' })
  }, [start])

  return (
    <dialog
      ref={dialog}
      aria-label={t('photo.viewer', { name })}
      onClose={onClose}
      className="m-0 h-dvh max-h-none w-full max-w-none bg-green-900 text-white"
    >
      {start !== undefined && (
        <button
          type="button"
          aria-label={t('close')}
          onClick={onClose}
          className="absolute end-4 top-[calc(0.75rem+env(safe-area-inset-top))] z-10 grid size-12 place-items-center rounded-full border border-white/25 bg-green-900/60"
        >
          <Icon name="close" />
        </button>
      )}
      <ul ref={list} className="flex h-full snap-x snap-mandatory overflow-x-auto overscroll-contain [scrollbar-width:none]">
        {photos.map(({ id, label }) => (
          <li key={id} className="relative h-full w-full shrink-0 snap-center">
            {start !== undefined && <SavedPhoto id={id} size="full" alt={`${name}, ${label}`} className="size-full object-contain!" />}
            <p className="absolute inset-x-0 bottom-[calc(1.5rem+env(safe-area-inset-bottom))] mx-auto w-fit rounded-full border border-white/25 bg-green-900/60 px-5 py-2 text-lg font-semibold">
              {label}
            </p>
          </li>
        ))}
      </ul>
    </dialog>
  )
}
