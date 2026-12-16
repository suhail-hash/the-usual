import { Link, Navigate, useParams } from 'react-router'
import { AREAS, SIDES, type Cut } from '../../shared/db/db'
import { formatDate } from '../../shared/i18n/formatDate'
import { t } from '../../shared/i18n/t'
import { SavedPhoto } from '../../shared/photos/SavedPhoto'
import { Screen } from '../../shared/ui/Screen'
import { useGoBack } from '../../shared/ui/useGoBack'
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
            <PastCut cut={cut} isUsual={cut.id === data.usual?.id} />
          </li>
        ))}
      </ul>
    </Screen>
  )
}

function PastCut({ cut, isUsual }: { cut: Cut; isUsual: boolean }) {
  const photoIds = SIDES.flatMap((side) => cut.photoIds[side] ?? [])
  const settings = AREAS.flatMap((area) => {
    const value = cut.settings[area]
    return value ? `${t(`area.${area}`)} ${describe(value).text}` : []
  })
  return (
    <Link to={`/clients/${cut.clientId}/cuts/${cut.id}`} className="grid gap-3 rounded-3xl bg-white p-4 active:scale-99">
      <span className="flex items-center justify-between">
        <span className="font-display text-xl font-bold">{formatDate(cut.date)}</span>
        {isUsual && (
          <span className="rounded-full bg-mint px-3 py-1 text-sm font-semibold text-green-900">{t('usual.title')}</span>
        )}
      </span>
      {photoIds.length > 0 && (
        <span className="grid grid-cols-4 gap-2">
          {photoIds.map((id) => (
            <SavedPhoto key={id} id={id} size="thumb" alt="" className="aspect-4/5 w-full rounded-xl" />
          ))}
        </span>
      )}
      {settings.length > 0 && <span className="text-muted">{settings.join(', ')}</span>}
      {cut.note && <span dir="auto" className="wrap-anywhere">{cut.note}</span>}
    </Link>
  )
}
