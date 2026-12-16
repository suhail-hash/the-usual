import type { Area, CutValue } from '../../shared/db/db'
import { t } from '../../shared/i18n/t'

export type Kind = CutValue['kind']

/** The ways each area can be cut. The first one is suggested. */
export const KINDS: Record<Area, Kind[]> = {
  top: ['length', 'guard'],
  sides: ['guard', 'length'],
  fade: ['fade'],
  neckline: ['neckline'],
  beard: ['guard', 'shaved'],
}

export function startValue(kind: Kind): CutValue {
  switch (kind) {
    case 'guard': return { kind, guard: 2 }
    case 'length': return { kind, mm: 40 }
    case 'fade': return { kind, height: 'mid', from: 0, to: 1 }
    case 'neckline': return { kind, style: 'taper' }
    case 'shaved': return { kind }
  }
}

/** Guard numbers with the hair length they leave, in millimetres. Brands differ slightly. */
const GUARD_MM: Record<number, number> = { 0: 0, 0.5: 1.5, 1: 3, 1.5: 4.5, 2: 6, 3: 10, 4: 13, 5: 16, 6: 19, 7: 22, 8: 25 }
const GUARDS = Object.keys(GUARD_MM).map(Number).sort((a, b) => a - b)

/** The next guard up (1) or down (-1), or undefined at the end of the range. */
export function nextGuard(guard: number, step: 1 | -1): number | undefined {
  return GUARDS[GUARDS.indexOf(guard) + step]
}

/** Half a centimetre longer (1) or shorter (-1), or undefined at the end of the range. */
export function nextLength(mm: number, step: 1 | -1): number | undefined {
  // Lands on a round step, even when the length was saved in between two.
  const next = step === 1 ? (Math.floor(mm / 5) + 1) * 5 : (Math.ceil(mm / 5) - 1) * 5
  return next >= 5 && next <= 300 ? next : undefined
}

export function formatGuard(guard: number) {
  return `#${guard}`
}

export function formatGuardLength(guard: number) {
  return `${GUARD_MM[guard] ?? guard * 3} mm`
}

export function formatLength(mm: number) {
  return `${Math.round(mm) / 10} cm`
}

/** One step more (1) or less (-1). Undefined at the end of the range, or when there are no steps. */
export function stepValue(value: CutValue, step: 1 | -1): CutValue | undefined {
  if (value.kind === 'guard') {
    const guard = nextGuard(value.guard, step)
    return guard === undefined ? undefined : { ...value, guard }
  }
  if (value.kind === 'length') {
    const mm = nextLength(value.mm, step)
    return mm === undefined ? undefined : { ...value, mm }
  }
  return undefined
}

/** The large text and the small explanation for one setting. */
export function describe(value: CutValue): { text: string; detail: string } {
  switch (value.kind) {
    case 'guard': return { text: formatGuard(value.guard), detail: `${t('kind.guard')}, ${formatGuardLength(value.guard)}` }
    case 'length': return { text: formatLength(value.mm), detail: t('kind.length') }
    case 'fade': return { text: value.from === value.to ? `#${value.from}` : `#${value.from}–${value.to}`, detail: t(`fade.${value.height}`) }
    case 'neckline': return { text: t(`neckline.${value.style}`), detail: '' }
    case 'shaved': return { text: t('kind.shaved'), detail: '' }
  }
}
