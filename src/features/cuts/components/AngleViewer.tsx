import { useState } from 'react'
import { SIDES, type Side } from '../../../shared/db/db'
import { formatDate } from '../../../shared/i18n/formatDate'
import { t } from '../../../shared/i18n/t'
import { SavedPhoto } from '../../../shared/photos/SavedPhoto'
import type { SidePhoto } from '../cutRules'

interface Props {
  name: string
  details: string
  photos: Partial<Record<Side, SidePhoto>>
}

/** The large photo at the top, with a button for each side that has one. */
export function AngleViewer({ name, details, photos }: Props) {
  const available = SIDES.filter((side) => photos[side])
  const [picked, setPicked] = useState<Side>('front')
  const side = photos[picked] ? picked : available[0]
  const photo = side && photos[side]

  return (
    <div className="relative h-105 overflow-hidden bg-green-900 text-white">
      {photo && (
        <SavedPhoto
          key={photo.photoId}
          id={photo.photoId}
          size="full"
          alt={t('side.photo', { name, side: t(`side.${side}`) })}
          className="absolute inset-0 size-full object-top"
        />
      )}
      <div className="absolute inset-x-0 bottom-0 h-1/2 bg-linear-to-b from-transparent via-green-900/75 to-green-900" />
      <div className="absolute inset-x-5 bottom-13">
        {photo?.takenAt && (
          <p className="mb-2 w-fit rounded-full border border-white/25 bg-green-900/45 px-3 py-1 text-sm backdrop-blur-md">
            {t('usual.photoFrom', { date: formatDate(photo.takenAt) })}
          </p>
        )}
        <h1 dir="auto" className="truncate text-[2.125rem] leading-tight">{name}</h1>
        <p className="text-green-200">{details}</p>
        {available.length > 1 && (
          <div className="mt-3 flex rounded-full border border-white/25 bg-green-900/45 p-1 backdrop-blur-md">
            {SIDES.map((option) => (
              <button
                key={option}
                type="button"
                disabled={!photos[option]}
                aria-pressed={option === side}
                onClick={() => setPicked(option)}
                className="min-h-10 flex-1 rounded-full text-sm font-semibold disabled:opacity-40 aria-pressed:bg-white aria-pressed:text-green-900"
              >
                {t(`side.${option}`)}
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
