import { useState } from 'react'
import { SIDES, type Side } from '../../../shared/db/db'
import { formatDate } from '../../../shared/i18n/formatDate'
import { t } from '../../../shared/i18n/t'
import { SavedPhoto } from '../../../shared/photos/SavedPhoto'
import type { SidePhoto } from '../cutRules'
import { PhotoViewer, type ViewerPhoto } from './PhotoViewer'

interface Props {
  name: string
  photos: Partial<Record<Side, SidePhoto>>
}

/** Every side at once. Tapping a card opens it large. */
export function PhotoCards({ name, photos }: Props) {
  const [opened, setOpened] = useState<number>()
  const shown: ViewerPhoto[] = SIDES.flatMap((side) => {
    const photo = photos[side]
    if (!photo) return []
    const label = t(`side.${side}`)
    // A photo from another visit says so, because the cut may have looked different.
    return { id: photo.photoId, label: photo.takenAt ? label + t('list.comma') + formatDate(photo.takenAt) : label }
  })
  if (shown.length === 0) return null

  return (
    <>
      <ul className={`grid h-84 gap-2 ${shown.length > 1 ? 'grid-cols-2' : ''}`}>
        {shown.map(({ id, label }, index) => (
          <li key={id} className={`min-h-0 ${shown.length === 3 && index === 0 ? 'row-span-2' : ''}`}>
            <button
              type="button"
              aria-label={t('photo.open', { side: label })}
              onClick={() => setOpened(index)}
              className="relative block size-full overflow-hidden rounded-[1.375rem] transition-transform active:scale-98"
            >
              <SavedPhoto id={id} size={shown.length > 2 ? 'thumb' : 'full'} alt="" className="size-full" />
              <span className="absolute start-2 bottom-2 rounded-full border border-white/25 bg-green-900/60 px-3 py-1 text-sm font-semibold text-white backdrop-blur-md">
                {label}
              </span>
            </button>
          </li>
        ))}
      </ul>
      <PhotoViewer name={name} photos={shown} start={opened} onClose={() => setOpened(undefined)} />
    </>
  )
}
