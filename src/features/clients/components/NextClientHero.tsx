import { Link } from 'react-router'
import { daysAgo } from '../../../shared/i18n/daysAgo'
import { t } from '../../../shared/i18n/t'
import { SavedPhoto } from '../../../shared/photos/SavedPhoto'
import { AREAS } from '../../../shared/db/db'
import { describe } from '../../cuts/cutValues'
import type { ClientSummary } from '../summarise'

/** The client who is probably next, with the cut readable without a tap. */
export function NextClientHero({ summary }: { summary: ClientSummary }) {
  const { client, usual, lastCutAt, intervalDays } = summary
  const photoId = usual?.photoIds.front ?? summary.facePhotoId
  const areas = AREAS.filter((area) => usual?.settings[area]).slice(0, 3)

  return (
    <Link to={`/clients/${client.id}`} className="relative mt-3 block h-83 overflow-hidden rounded-[1.875rem] bg-green-900 text-white transition-transform active:scale-98">
      {photoId && <SavedPhoto id={photoId} size="full" alt="" className="absolute inset-0 size-full object-top" />}
      <span className="absolute inset-x-0 bottom-0 h-3/5 bg-linear-to-b from-transparent via-green-900/75 to-green-900" />
      <span className="absolute start-3.5 top-3.5 rounded-full border border-white/25 bg-green-900/45 px-3 py-1.5 text-sm font-semibold backdrop-blur-md">
        {t('clients.next')}
      </span>
      <span className="absolute inset-x-4 bottom-4 block">
        <span dir="auto" className="block truncate font-display text-[2rem] leading-tight font-bold">{client.name}</span>
        {lastCutAt && intervalDays && (
          <span className="block text-green-200">{t('clients.next.detail', { days: intervalDays, ago: daysAgo(lastCutAt).toLowerCase() })}</span>
        )}
        {areas.length > 0 && (
          <span className="mt-3 flex gap-2">
            {areas.map((area) => (
              <span key={area} className="min-w-0 flex-1 rounded-2xl border border-white/25 bg-green-900/45 px-3 py-2 text-sm text-green-200">
                {t(`area.${area}`)}
                <span dir="auto" className="block truncate font-display text-lg leading-snug font-bold text-white">{describe(usual!.settings[area]!).text}</span>
              </span>
            ))}
          </span>
        )}
      </span>
    </Link>
  )
}
