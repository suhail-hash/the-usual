import type { Area, CutValue } from '../../../shared/db/db'
import { t } from '../../../shared/i18n/t'
import { Choice } from '../../../shared/ui/Choice'
import { Sheet } from '../../../shared/ui/Sheet'
import { Stepper } from '../../../shared/ui/Stepper'
import { formatGuard, formatGuardLength, formatLength, KINDS, nextGuard, nextLength, startValue } from '../cutValues'

interface Props {
  area: Area
  /** The sheet is open while there is a value. */
  value?: CutValue
  open: boolean
  onChange: (value: CutValue | undefined) => void
  onClose: () => void
}

/** Changes how one area was cut. */
export function SettingSheet({ area, value, open, onChange, onClose }: Props) {
  const kinds = KINDS[area]
  return (
    <Sheet title={t(`area.${area}`)} open={open} onClose={onClose} closeLabel={t('done')}>
      {value && (
        <>
          {kinds.length > 1 && (
            <Choice
              label={t(`area.${area}`)}
              options={kinds.map((kind) => ({ value: kind, label: t(`kind.${kind}`) }))}
              value={value.kind}
              onChange={(kind) => onChange(startValue(kind))}
            />
          )}
          <ValueEditor value={value} onChange={onChange} />
        </>
      )}
      <button
        type="button"
        onClick={() => {
          onChange(undefined)
          onClose()
        }}
        className="min-h-12 font-semibold text-coral"
      >
        {t('cut.remove')}
      </button>
    </Sheet>
  )
}

function ValueEditor({ value, onChange }: { value: CutValue; onChange: (value: CutValue) => void }) {
  switch (value.kind) {
    case 'guard':
      return <GuardStepper label={t('kind.guard')} guard={value.guard} onChange={(guard) => onChange({ ...value, guard })} />
    case 'length': {
      const step = (by: 1 | -1) => {
        const mm = nextLength(value.mm, by)
        return mm === undefined ? undefined : () => onChange({ ...value, mm })
      }
      return <Stepper label={t('kind.length')} value={formatLength(value.mm)} onLess={step(-1)} onMore={step(1)} />
    }
    case 'fade':
      return (
        <>
          <Choice
            label={t('kind.fade')}
            options={(['low', 'mid', 'high'] as const).map((height) => ({ value: height, label: t(`fade.${height}`) }))}
            value={value.height}
            onChange={(height) => onChange({ ...value, height })}
          />
          <GuardStepper label={t('fade.from')} guard={value.from} onChange={(from) => onChange({ ...value, from, to: Math.max(from, value.to) })} />
          <GuardStepper label={t('fade.to')} guard={value.to} onChange={(to) => onChange({ ...value, to, from: Math.min(to, value.from) })} />
        </>
      )
    case 'neckline':
      return (
        <Choice
          label={t('kind.neckline')}
          options={(['taper', 'round', 'square'] as const).map((style) => ({ value: style, label: t(`neckline.${style}`) }))}
          value={value.style}
          onChange={(style) => onChange({ ...value, style })}
        />
      )
    case 'shaved':
      return null
  }
}

function GuardStepper({ label, guard, onChange }: { label: string; guard: number; onChange: (guard: number) => void }) {
  const step = (by: 1 | -1) => {
    const next = nextGuard(guard, by)
    return next === undefined ? undefined : () => onChange(next)
  }
  return <Stepper label={label + t('list.comma') + formatGuardLength(guard)} value={formatGuard(guard)} onLess={step(-1)} onMore={step(1)} />
}
