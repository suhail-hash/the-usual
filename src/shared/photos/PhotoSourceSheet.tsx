import type { ChangeEvent } from 'react'
import { t } from '../i18n/t'
import { Icon, type IconName } from '../ui/Icon'
import { Sheet } from '../ui/Sheet'

interface Props {
  title: string
  open: boolean
  onClose: () => void
  onPick: (file: File) => void
}

/** Lets the barber take a photo now or choose one already on the phone. */
export function PhotoSourceSheet({ title, open, onClose, onPick }: Props) {
  function handleChange(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0]
    event.target.value = '' // So choosing the same photo twice still counts as a change.
    if (!file) return
    onClose()
    onPick(file)
  }

  return (
    <Sheet title={title} open={open} onClose={onClose}>
      <Option icon="camera" title={t('photo.take')} hint={t('photo.take.hint')} useCamera onChange={handleChange} />
      <Option icon="gallery" title={t('photo.choose')} hint={t('photo.choose.hint')} onChange={handleChange} />
    </Sheet>
  )
}

interface OptionProps {
  icon: IconName
  title: string
  hint: string
  useCamera?: boolean
  onChange: (event: ChangeEvent<HTMLInputElement>) => void
}

function Option({ icon, title, hint, useCamera = false, onChange }: OptionProps) {
  return (
    <label
      className={`relative flex cursor-pointer items-center gap-3.5 rounded-3xl p-4 outline-offset-2 outline-green-400 transition-transform focus-within:outline-3 active:scale-98 ${useCamera ? 'bg-green-600 text-white' : 'bg-white'}`}
    >
      <span
        className={`grid size-13 place-items-center rounded-2xl ${useCamera ? 'bg-mint text-green-900' : 'bg-green-100 text-green-600'}`}
      >
        <Icon name={icon} />
      </span>
      <span>
        <span className="block font-semibold">{title}</span>
        <span className={`block text-sm ${useCamera ? 'text-green-200' : 'text-muted'}`}>{hint}</span>
      </span>
      {/* "capture" opens the camera straight away. Without it, the phone shows its gallery. */}
      <input
        type="file"
        accept="image/*"
        capture={useCamera ? 'environment' : undefined}
        onChange={onChange}
        className="sr-only"
      />
    </label>
  )
}
