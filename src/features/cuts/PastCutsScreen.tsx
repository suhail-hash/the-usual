import { useState } from 'react'
import { Link, Navigate, useParams } from 'react-router'
import { AREAS, SIDES, type Cut } from '../../shared/db/db'
import { formatDate } from '../../shared/i18n/formatDate'
import { isolate, t } from '../../shared/i18n/t'
import { SavedPhoto } from '../../shared/photos/SavedPhoto'
import { Icon } from '../../shared/ui/Icon'
import { Screen } from '../../shared/ui/Screen'
import { useGoBack } from '../../shared/ui/useGoBack'
import { PhotoViewer } from './components/PhotoViewer'
import { describe } from './cutValues'
import { useClientCuts } from './useClientCuts'

export function PastCutsScreen() {
  const { clientId = '' } = useParams()
  const data = useClientCuts(clientId)
  const goBack = useGoBack(`/clients/${clientId}`)
  if (data === null) return <Navigate to="/" replace />

  return (
    <Screen title={t('past.title')} onBack={goBack}>
      {data?.cuts.length === 0 && <p className="text-muted">{t('past.empty')}</p>}
      <ul className="grid gap-3">
        {data?.cuts.map((cut) => (
          <li key={cut.id}>
            <PastCut name={data.client.name} cut={cut} isUsual={cut.id === data.usual?.id} />
          </li>
        ))}
      </ul>
    </Screen>
  )
}

function PastCut({ name, cut, isUsual }: { name: string; cut: Cut; isUsual: boolean }) {
  const [opened, setOpened] = useState<number>()
  const photos = SIDES.flatMap((side) => {
    const id = cut.photoIds[side]
    return id ? [{ id, label: t(`side.${side}`) }] : []
  })
  const settings = AREAS.flatMap((area) => {
    const value = cut.settings[area]
    return value ? `${t(`area.${area}`)} ${isolate(describe(value).text)}` : []
  })
  return (
    <article className="relative grid gap-3 rounded-3xl bg-white p-4">
      <div className="flex items-center justify-between">
        {/* The link covers the whole card. The photos lie above it and open large. */}
        <Link
          to={`/clients/${cut.clientId}/cuts/${cut.id}`}
          className="font-display text-xl font-bold after:absolute after:inset-0 after:rounded-3xl"
        >
          {formatDate(cut.date)}
        </Link>
        <span className="flex items-center gap-2">
          {isUsual && (
            <span className="rounded-full bg-mint px-3 py-1 text-sm font-semibold text-green-900">{t('usual.title')}</span>
          )}
          <Icon name="forward" className="size-5 text-muted" />
        </span>
      </div>
      {photos.length > 0 && (
        <ul className="relative z-1 grid grid-cols-4 gap-2">
          {photos.map(({ id, label }, index) => (
            <li key={id}>
              <button
                type="button"
                aria-label={t('photo.open', { side: label })}
                onClick={() => setOpened(index)}
                className="block w-full transition-transform active:scale-97"
              >
                <SavedPhoto id={id} size="thumb" alt="" className="aspect-4/5 w-full rounded-xl" />
              </button>
            </li>
          ))}
        </ul>
      )}
      {settings.length > 0 && <p className="text-muted">{settings.join(t('list.comma'))}</p>}
      {cut.note && <p dir="auto" className="wrap-anywhere">{cut.note}</p>}
      <PhotoViewer name={name} photos={photos} start={opened} onClose={() => setOpened(undefined)} />
    </article>
  )
}
