import { Navigate, useNavigate, useParams } from 'react-router'
import { AREAS, type Cut } from '../../shared/db/db'
import { formatDate } from '../../shared/i18n/formatDate'
import { t } from '../../shared/i18n/t'
import { Button } from '../../shared/ui/Button'
import { Icon, type IconName } from '../../shared/ui/Icon'
import { useGoBack } from '../../shared/ui/useGoBack'
import { PhotoCards } from './components/PhotoCards'
import { SettingTile } from './components/SettingTile'
import { photosForUsual } from './cutRules'
import { useClientCuts } from './useClientCuts'

export function UsualScreen() {
  const { clientId = '' } = useParams()
  const data = useClientCuts(clientId)
  const navigate = useNavigate()
  const goBack = useGoBack('/')

  if (data === null) return <Navigate to="/" replace />
  if (!data) return null
  const { client, cuts, usual } = data

  const photos = usual ? photosForUsual(usual, cuts) : {}
  if (!photos.front && client.photoId) photos.front = { photoId: client.photoId }
  const details = cuts[0]
    ? `${t('usual.visits', { count: cuts.length })}. ${t('usual.lastCut', { date: formatDate(cuts[0].date) })}.`
    : t('usual.none.title')

  return (
    <main className="mx-auto min-h-dvh max-w-md px-5 pt-[calc(0.75rem+env(safe-area-inset-top))] pb-[calc(7rem+env(safe-area-inset-bottom))]">
      <header className="mb-3 flex items-center gap-2">
        <RoundButton icon="back" label={t('back')} onClick={goBack} />
        <div className="min-w-0 flex-1 ps-1">
          <h1 dir="auto" className="truncate text-2xl leading-tight">{client.name}</h1>
          <p className="truncate text-sm text-muted">{details}</p>
        </div>
        <RoundButton icon="edit" label={t('editClient.open', { name: client.name })} onClick={() => navigate(`/clients/${clientId}/edit`)} />
        {cuts.length > 0 && <RoundButton icon="clock" label={t('past.title')} onClick={() => navigate(`/clients/${clientId}/cuts`)} />}
      </header>

      <PhotoCards name={client.name} photos={photos} />

      <section className="pt-5">
        {usual ? (
          <Settings usual={usual} />
        ) : (
          <div className="grid gap-2 pt-6 text-center">
            <h2 className="text-2xl">{t('usual.none.title')}</h2>
            <p className="text-lg text-muted">{t('usual.none.text')}</p>
          </div>
        )}
      </section>

      <div className="pointer-events-none fixed inset-x-0 bottom-0 bg-linear-to-t from-bg from-55% to-transparent pt-10 pb-[calc(1.25rem+env(safe-area-inset-bottom))]">
        <div className="pointer-events-auto mx-auto max-w-md px-5">
          <Button icon="check" onClick={() => navigate(`/clients/${clientId}/cuts/new`)}>
            {usual ? t('usual.save') : t('usual.saveFirst')}
          </Button>
        </div>
      </div>
    </main>
  )
}

function Settings({ usual }: { usual: Cut }) {
  const areas = AREAS.filter((area) => usual.settings[area])
  return (
    <>
      <h2 className="mb-3 text-2xl">{t('usual.title')}</h2>
      {areas.length === 0 && !usual.note && <p className="text-muted">{t('usual.noSettings')}</p>}
      <ul className="grid grid-cols-2 gap-2">
        {areas.map((area, index) => (
          <SettingTile key={area} area={area} value={usual.settings[area]!} index={index} />
        ))}
        {usual.note && (
          <li
            className={`rise min-h-23 rounded-[1.25rem] bg-coral-soft px-3.5 py-2.5 ${areas.length % 2 === 0 ? 'col-span-2' : ''}`}
            style={{ animationDelay: `${areas.length * 35}ms` }}
          >
            <p className="flex items-center justify-between text-sm font-semibold text-coral">
              {t('usual.watchOut')}
              <Icon name="note" className="size-5" />
            </p>
            <p dir="auto" className="mt-1 leading-snug wrap-anywhere">{usual.note}</p>
          </li>
        )}
      </ul>
    </>
  )
}

function RoundButton({ icon, label, onClick }: { icon: IconName; label: string; onClick: () => void }) {
  return (
    <button
      type="button"
      aria-label={label}
      onClick={onClick}
      className="grid size-11 shrink-0 place-items-center rounded-full bg-white"
    >
      <Icon name={icon} />
    </button>
  )
}
