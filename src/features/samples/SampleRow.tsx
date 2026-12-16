import { t } from '../../shared/i18n/t'
import { ErrorMessage } from '../../shared/ui/ErrorMessage'
import { Icon } from '../../shared/ui/Icon'
import { useSamples } from './useSamples'

/** Adds the made-up clients next to the real ones, or takes them out again. */
export function SampleRow() {
  const { loaded, add, remove, saving, problem } = useSamples()
  return (
    <>
      <button
        type="button"
        disabled={saving || loaded === undefined}
        onClick={() => (loaded ? remove() : add())}
        className="flex min-h-18 w-full items-center justify-between gap-4 px-4 py-3 text-start"
      >
        <span>
          <span className="block font-semibold">{loaded ? t('samples.removeAll') : t('samples.add')}</span>
          <span className="block text-sm text-muted">{t('samples.hint')}</span>
        </span>
        <Icon name={loaded ? 'minus' : 'plus'} className="size-6 text-green-600" />
      </button>
      <ErrorMessage>{problem}</ErrorMessage>
    </>
  )
}
