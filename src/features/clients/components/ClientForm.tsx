import { useRef, useState, type ReactNode, type SubmitEvent } from 'react'
import { t } from '../../../shared/i18n/t'
import { PhotoSourceSheet } from '../../../shared/photos/PhotoSourceSheet'
import { preparePhoto, type PreparedPhoto } from '../../../shared/photos/preparePhoto'
import { SavedPhoto } from '../../../shared/photos/SavedPhoto'
import { useBlobUrl } from '../../../shared/photos/useBlobUrl'
import { Button } from '../../../shared/ui/Button'
import { ErrorMessage } from '../../../shared/ui/ErrorMessage'
import { Icon } from '../../../shared/ui/Icon'

interface Props {
  startName: string
  savedPhotoId?: string
  saveLabel: string
  saving: boolean
  /** Why saving failed, ready to show. */
  problem?: string
  onSave: (name: string, photo?: PreparedPhoto) => void
}

/** Name and photo, used for both new and existing clients. */
export function ClientForm({ startName, savedPhotoId, saveLabel, saving, problem, onSave }: Props) {
  const [name, setName] = useState(startName)
  const [nameMissing, setNameMissing] = useState(false)
  const [photo, setPhoto] = useState<PreparedPhoto>()
  const [photoStatus, setPhotoStatus] = useState<'idle' | 'preparing' | 'failed'>('idle')
  const [sheetOpen, setSheetOpen] = useState(false)
  const nameInput = useRef<HTMLInputElement>(null)
  const previewUrl = useBlobUrl(photo?.full)
  const preparing = photoStatus === 'preparing'

  async function handlePick([file]: File[]) {
    if (!file) return
    setSheetOpen(false)
    setPhotoStatus('preparing')
    try {
      setPhoto(await preparePhoto(file))
      setPhotoStatus('idle')
    } catch (error) {
      console.error('Could not open the photo', error)
      setPhotoStatus('failed')
    }
  }

  function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault()
    if (name.trim()) return onSave(name, photo)
    setNameMissing(true)
    nameInput.current?.focus()
  }

  const fill = 'absolute inset-0 size-full'
  let picture: ReactNode
  if (previewUrl) picture = <img src={previewUrl} alt="" className={`object-cover ${fill}`} />
  else if (savedPhotoId) picture = <SavedPhoto id={savedPhotoId} size="full" alt="" className={fill} />

  return (
    <form onSubmit={handleSubmit} noValidate className="grid gap-5">
      <button
        type="button"
        onClick={() => setSheetOpen(true)}
        disabled={preparing}
        className={`relative grid h-80 w-full place-items-center overflow-hidden rounded-[1.875rem] font-semibold text-green-600 ${picture ? '' : 'border-2 border-dashed border-green-400 bg-white'}`}
      >
        {picture}
        <span
          className={
            picture
              ? 'absolute bottom-4 rounded-full border border-white/25 bg-green-900/60 px-4 py-2 text-sm text-white backdrop-blur-md'
              : 'grid justify-items-center gap-2'
          }
        >
          {!picture && <Icon name="camera" className="size-9" />}
          {preparing ? t('photo.preparing') : picture ? t('photo.change') : t('photo.add')}
        </span>
      </button>

      <div>
        <label htmlFor="client-name" className="mb-2 block font-semibold">
          {t('newClient.name')}
        </label>
        <input
          ref={nameInput}
          id="client-name"
          value={name}
          onChange={(event) => {
            setName(event.target.value)
            setNameMissing(false)
          }}
          aria-invalid={nameMissing}
          aria-describedby={nameMissing ? 'name-missing' : undefined}
          autoComplete="off"
          autoCapitalize="words"
          enterKeyHint="done"
          dir="auto"
          className="h-15 w-full rounded-2xl border-2 border-line bg-white px-4.5 text-lg focus:border-green-600 aria-invalid:border-coral"
        />
        {nameMissing && (
          <p id="name-missing" className="mt-2 text-coral">
            {t('newClient.name.missing')}
          </p>
        )}
      </div>

      <ErrorMessage>{problem ? t('newClient.failed', { reason: problem }) : photoStatus === 'failed' ? t('photo.failed') : undefined}</ErrorMessage>

      <Button type="submit" icon="check" disabled={saving || preparing}>
        {saving ? t('newClient.saving') : saveLabel}
      </Button>

      <PhotoSourceSheet title={t('photo.sheet')} open={sheetOpen} onClose={() => setSheetOpen(false)} onPick={handlePick} />
    </form>
  )
}
