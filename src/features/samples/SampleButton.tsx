import { t } from '../../shared/i18n/t'
import { ErrorMessage } from '../../shared/ui/ErrorMessage'
import { useSamples } from './useSamples'

export function SampleButton({ onAdded }: { onAdded?: () => void }) {
  const { add, saving, problem } = useSamples()
  return (
    <>
      <button
        type="button"
        disabled={saving}
        onClick={async () => {
          if (await add()) onAdded?.()
        }}
        className="min-h-12 font-semibold text-green-600"
      >
        {t('samples.add')}
      </button>
      <ErrorMessage>{problem}</ErrorMessage>
    </>
  )
}
