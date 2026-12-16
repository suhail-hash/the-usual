import { useRef, useState, type SubmitEvent } from 'react'
import { useNavigate, useSearchParams } from 'react-router'
import { t } from '../../shared/i18n/t'
import { PhotoSourceSheet } from '../../shared/photos/PhotoSourceSheet'
import { preparePhoto, type PreparedPhoto } from '../../shared/photos/preparePhoto'
import { useBlobUrl } from '../../shared/photos/useBlobUrl'
import { Button } from '../../shared/ui/Button'
import { Icon } from '../../shared/ui/Icon'
import { useAddClient } from './useAddClient'

export function NewClientScreen() {
  const navigate = useNavigate()
  const [params] = useSearchParams()
  const [name, setName] = useState(params.get('name') ?? '')
  const [nameMissing, setNameMissing] = useState(false)
  const [photo, setPhoto] = useState<PreparedPhoto>()
  const [photoStatus, setPhotoStatus] = useState<'idle' | 'preparing' | 'failed'>('idle')
  const [sheetOpen, setSheetOpen] = useState(false)
  const nameInput = useRef<HTMLInputElement>(null)
  const previewUrl = useBlobUrl(photo?.full)
  const { save, status } = useAddClient()

  async function handlePick(file: File) {
    setPhotoStatus('preparing')
    try {
      setPhoto(await preparePhoto(file))
      setPhotoStatus('idle')
    } catch (error) {
      console.error('Could not open the photo', error)
      setPhotoStatus('failed')
    }
  }

  async function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!name.trim()) {
      setNameMissing(true)
      nameInput.current?.focus()
      return
    }
    if (await save(name, photo)) navigate('/', { replace: true })
  }

  let photoLabel = t('photo.add')
  if (photo) photoLabel = t('photo.change')
  if (photoStatus === 'preparing') photoLabel = t('photo.preparing')

  let error: string | undefined
  if (photoStatus === 'failed') error = t('photo.failed')
  if (status === 'failed') error = t('newClient.failed')

  return (
    <main className="mx-auto min-h-dvh max-w-md px-5 pt-[calc(1rem+env(safe-area-inset-top))] pb-[calc(1.25rem+env(safe-area-inset-bottom))]">
      <header className="mb-4 flex items-center gap-3.5">
        <button
          type="button"
          aria-label={t('close')}
          onClick={() => navigate('/', { replace: true })}
          className="grid size-11 place-items-center rounded-full bg-white"
        >
          <Icon name="close" />
        </button>
        <h1 className="text-2xl">{t('newClient.title')}</h1>
      </header>

      <form onSubmit={handleSubmit} noValidate className="grid gap-5">
        <button
          type="button"
          onClick={() => setSheetOpen(true)}
          disabled={photoStatus === 'preparing'}
          className={`relative grid h-80 w-full place-items-center overflow-hidden rounded-[1.875rem] font-semibold text-green-600 ${previewUrl ? '' : 'border-2 border-dashed border-green-400 bg-white'}`}
        >
          {previewUrl ? (
            <>
              <img src={previewUrl} alt="" className="absolute inset-0 size-full object-cover" />
              <span className="absolute bottom-4 rounded-full border border-white/25 bg-green-900/60 px-4 py-2 text-sm text-white backdrop-blur-md">
                {photoLabel}
              </span>
            </>
          ) : (
            <span className="grid justify-items-center gap-2">
              <Icon name="camera" className="size-9" />
              {photoLabel}
            </span>
          )}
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

        {error && (
          <p role="alert" className="rounded-2xl bg-coral-soft p-4 text-coral">
            {error}
          </p>
        )}

        <Button type="submit" icon="check" disabled={status === 'saving' || photoStatus === 'preparing'}>
          {status === 'saving' ? t('newClient.saving') : t('newClient.save')}
        </Button>
      </form>

      <PhotoSourceSheet
        title={t('photo.sheet')}
        open={sheetOpen}
        onClose={() => setSheetOpen(false)}
        onPick={handlePick}
      />
    </main>
  )
}
