import { useState } from 'react'
import { SIDES, type Side } from '../../../shared/db/db'
import { t } from '../../../shared/i18n/t'
import { PhotoSourceSheet } from '../../../shared/photos/PhotoSourceSheet'
import { SavedPhoto } from '../../../shared/photos/SavedPhoto'
import { useBlobUrl } from '../../../shared/photos/useBlobUrl'
import { Icon } from '../../../shared/ui/Icon'
import type { DraftPhoto, DraftPhotos } from '../cutRepo'

interface Props {
  photos: DraftPhotos
  onPick: (side: Side, file: File) => void
}

export function PhotoSlots({ photos, onPick }: Props) {
  const [side, setSide] = useState<Side>('front')
  const [open, setOpen] = useState(false)
  return (
    <>
      <div className="grid grid-cols-4 gap-2">
        {SIDES.map((option) => (
          <Slot
            key={option}
            label={t(`side.${option}`)}
            photo={photos[option]}
            onClick={() => {
              setSide(option)
              setOpen(true)
            }}
          />
        ))}
      </div>
      <PhotoSourceSheet title={t(`side.${side}`)} open={open} onClose={() => setOpen(false)} onPick={(file) => onPick(side, file)} />
    </>
  )
}

function Slot({ label, photo, onClick }: { label: string; photo?: DraftPhoto; onClick: () => void }) {
  const url = useBlobUrl(photo?.kind === 'new' ? photo.photo.thumb : undefined)
  const shape = 'mb-1.5 aspect-4/5 w-full rounded-2xl'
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
