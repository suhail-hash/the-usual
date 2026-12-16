import type { Area, CutValue } from '../../../shared/db/db'
import { t } from '../../../shared/i18n/t'
import { Icon, type IconName } from '../../../shared/ui/Icon'
import { describe, stepValue } from '../cutValues'
import { areaColour } from './areaColour'

interface Props {
  area: Area
  value?: CutValue
  onChange: (value: CutValue) => void
  /** Opens every option for this area. */
  onOpen: () => void
}

/** One area of the cut. Numbers change right here, without opening anything. */
export function SettingRow({ area, value, onChange, onOpen }: Props) {
  const shown = value && describe(value)
  const hasSteps = value?.kind === 'guard' || value?.kind === 'length'
  const name = t(`area.${area}`)

  function step(icon: IconName, label: string, by: 1 | -1) {
    const next = value && stepValue(value, by)
    return (
      <button
        type="button"
        aria-label={`${name}: ${label}`}
        data-tour={`${area}-${by === 1 ? 'more' : 'less'}`}
        disabled={!next}
        onClick={() => next && onChange(next)}
        className="grid size-11 shrink-0 place-items-center rounded-full bg-green-100 text-green-600 active:scale-95 disabled:opacity-35"
      >
        <Icon name={icon} className="size-5" />
      </button>
    )
  }

  return (
    <li className="flex min-h-16 items-center gap-1 py-2">
      <button type="button" onClick={onOpen} className="flex min-h-11 min-w-0 flex-1 items-center gap-3 text-start">
        <span className={`h-9 w-2 shrink-0 rounded-full ${areaColour[area]}`} />
        <span className="min-w-0 flex-1">
          <span className="block font-semibold">{name}</span>
          {shown?.detail && <span className="block text-sm text-muted">{shown.detail}</span>}
        </span>
        {!hasSteps && shown && (
          <span className="flex items-center gap-1 font-display text-xl font-bold">
            <span dir="auto">{shown.text}</span>
            <Icon name="forward" className="size-5 text-muted" />
          </span>
        )}
        {!shown && (
          <span className="flex items-center gap-1 font-semibold text-green-600">
            <Icon name="plus" className="size-5" />
            {t('cut.notSet')}
          </span>
        )}
      </button>
      {hasSteps && shown && (
        <>
          {step('minus', t('less'), -1)}
          <output dir="auto" className="w-18 text-center font-display text-xl font-bold">{shown.text}</output>
          {step('plus', t('more'), 1)}
        </>
      )}
    </li>
  )
}
