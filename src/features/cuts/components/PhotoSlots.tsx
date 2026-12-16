import { useState } from 'react'
import { SIDES, type Side } from '../../../shared/db/db'
import { t } from '../../../shared/i18n/t'
import { PhotoSourceSheet } from '../../../shared/photos/PhotoSourceSheet'
import { SavedPhoto } from '../../../shared/photos/SavedPhoto'
import { useBlobUrl } from '../../../shared/photos/useBlobUrl'
import { Icon } from '../../../shared/ui/Icon'
import type { DraftPhoto, DraftPhotos } from '../cutRepo'
import { spreadOverSides } from '../cutRules'

interface Props {
  photos: DraftPhotos
  onPick: (side: Side, file: File) => void
}

export function PhotoSlots({ photos, onPick }: Props) {
  const [side, setSide] = useState<Side>('front')
  const [open, setOpen] = useState(false)

  /** Fills the tapped side, then the empty ones, and stays open for the next empty side. */
  function handlePick(files: File[]) {
    const replacing = photos[side] !== undefined
    const filled = SIDES.filter((one) => photos[one])
    const { placed, next } = spreadOverSides(files, side, filled)
    for (const [one, file] of placed) onPick(one, file)
    if (replacing || !next) setOpen(false)
    else setSide(next)
  }

  return (
    <>
      <div className="grid grid-cols-4 gap-2">
        {SIDES.map((option) => (
          <Slot
            key={option}
            label={t(`side.${option}`)}
            photo={photos[option]}
            active={open && option === side}
            onClick={() => {
              setSide(option)
              setOpen(true)
            }}
          />
        ))}
      </div>
      <PhotoSourceSheet
        title={t('photo.of', { side: t(`side.${side}`) })}
        open={open}
        several={!photos[side]}
        onClose={() => setOpen(false)}
        onPick={handlePick}
      />
    </>
  )
}

function Slot({ label, photo, active, onClick }: { label: string; photo?: DraftPhoto; active: boolean; onClick: () => void }) {
  const url = useBlobUrl(photo?.kind === 'new' ? photo.photo.thumb : undefined)
  const shape = `mb-1.5 aspect-4/5 w-full rounded-2xl ${active ? 'outline-3 outline-offset-2 outline-green-400' : ''}`
  return (
    <button type="button" onClick={onClick} className="min-w-0 text-center text-sm font-semibold text-green-600">
      {photo?.kind === 'saved' && <SavedPhoto id={photo.photoId} size="thumb" alt="" className={shape} />}
      {photo?.kind === 'new' && <img src={url} alt="" className={`object-cover ${shape}`} />}
      {!photo && (
        <span className={`grid place-items-center border-2 border-dashed border-green-400 bg-white ${shape}`}>
          <Icon name="camera" />
        </span>
      )}
      {label}
    </button>
  )
}
