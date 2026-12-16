import { t } from '../i18n/t'
import { Icon } from './Icon'

interface Props {
  label: string
  value: string
  onLess?: () => void
  onMore?: () => void
}

/** Big minus and plus buttons, for busy hands. Leave a handler out at the end of the range. */
export function Stepper({ label, value, onLess, onMore }: Props) {
  const button = 'grid size-15 place-items-center rounded-full bg-green-100 text-green-600 active:scale-95 disabled:opacity-35'
  return (
    <div role="group" aria-label={label} className="flex items-center justify-between rounded-3xl bg-white p-3">
      <button type="button" aria-label={t('less')} disabled={!onLess} onClick={onLess} className={button}>
        <Icon name="minus" />
      </button>
      <span className="text-center">
        <span className="block text-sm text-muted">{label}</span>
        <output className="block font-display text-3xl font-bold">{value}</output>
      </span>
      <button type="button" aria-label={t('more')} disabled={!onMore} onClick={onMore} className={button}>
        <Icon name="plus" />
      </button>
    </div>
  )
}
