import { isSample, type Client } from '../../shared/db/db'
import { t } from '../../shared/i18n/t'
import { ErrorMessage } from '../../shared/ui/ErrorMessage'
import { useSamples } from './useSamples'

/** Says that some clients are made up, and removes them with one tap. */
export function SampleBanner({ clients }: { clients: Client[] }) {
  const { remove, saving, problem } = useSamples()
  if (!clients.some((client) => isSample(client.id))) return null
  return (
    <>
      <div className="mt-2 flex items-center justify-between gap-3 rounded-2xl bg-green-100 py-1.5 ps-4 pe-2">
        <p>{t('samples.here')}</p>
        <button type="button" onClick={remove} disabled={saving} className="min-h-11 shrink-0 px-2 font-semibold text-green-600">
          {t('samples.remove')}
        </button>
      </div>
      <ErrorMessage>{problem}</ErrorMessage>
    </>
  )
}
