import { Navigate, useNavigate, useParams } from 'react-router'
import { formatDate } from '../../shared/i18n/formatDate'
import { t } from '../../shared/i18n/t'
import { BottomBar } from '../../shared/ui/BottomBar'
import { Button } from '../../shared/ui/Button'
import { Icon, type IconName } from '../../shared/ui/Icon'
import { useGoBack } from '../../shared/ui/useGoBack'
import { CutDetails } from './components/CutDetails'
import { PhotoCards } from './components/PhotoCards'
import { photosForUsual } from './cutRules'
import { useJustSaved } from './justSaved'
import { useClientCuts } from './useClientCuts'

export function UsualScreen() {
  const { clientId = '' } = useParams()
  const data = useClientCuts(clientId)
  const navigate = useNavigate()
  const goBack = useGoBack('/')
  const justSaved = useJustSaved(clientId)

  if (data === null) return <Navigate to="/" replace />
  if (!data) return null
  const { client, cuts, usual } = data

  const photos = usual ? photosForUsual(usual, cuts) : {}
  if (!photos.front && client.photoId) photos.front = { photoId: client.photoId }
  const details = cuts[0]
    ? `${t('usual.visits', { count: cuts.length })}. ${t('usual.lastCut', { date: formatDate(cuts[0].date) })}.`
    : t('usual.none.title')

  return (
    <main className="appear mx-auto min-h-dvh max-w-md px-5 pt-[calc(0.75rem+env(safe-area-inset-top))] pb-[calc(7rem+env(safe-area-inset-bottom))]">
      <header className="mb-3 flex items-center gap-2">
        <RoundButton icon="back" label={t('back')} onClick={goBack} />
        <div className="min-w-0 flex-1 ps-1">
          <h1 dir="auto" className="truncate text-2xl leading-tight">{client.name}</h1>
          <p className="truncate text-sm text-muted">{details}</p>
        </div>
        <RoundButton icon="edit" label={t('editClient.open', { name: client.name })} onClick={() => navigate(`/clients/${clientId}/edit`)} />
        {cuts.length > 0 && <RoundButton tour="past-cuts" icon="clock" label={t('past.title')} onClick={() => navigate(`/clients/${clientId}/cuts`)} />}
      </header>

      <PhotoCards name={client.name} photos={photos} />

      <section data-tour="usual" className="pt-5">
        {usual ? (
          <>
            <h2 className="mb-3 text-2xl">{t('usual.title')}</h2>
            <CutDetails cut={usual} />
          </>
        ) : (
          <div className="grid gap-2 pt-6 text-center">
            <h2 className="text-2xl">{t('usual.none.title')}</h2>
            <p className="text-lg text-muted">{t('usual.none.text')}</p>
          </div>
        )}
      </section>

      <BottomBar>
        {justSaved ? (
          <>
            <p role="status" className="rise mx-auto flex items-center gap-2 rounded-full bg-mint px-4 py-2 font-semibold text-green-900">
              <Icon name="check" className="size-5" />
              {t('usual.saved')}
            </p>
            <Button onClick={goBack}>{t('done')}</Button>
          </>
        ) : (
          <Button data-tour="new-cut" icon="plus" onClick={() => navigate(`/clients/${clientId}/cuts/new`)}>
            {usual ? t('usual.newCut') : t('usual.firstCut')}
          </Button>
        )}
      </BottomBar>
    </main>
  )
}

function RoundButton({ icon, label, tour, onClick }: { icon: IconName; label: string; tour?: string; onClick: () => void }) {
  return (
    <button
      type="button"
      aria-label={label}
      data-tour={tour}
      onClick={onClick}
      className="grid size-11 shrink-0 place-items-center rounded-full bg-white"
    >
      <Icon name={icon} />
    </button>
  )
}
