import { getLocale } from './language'

/** 4.5 in English, 4,5 in German. */
export function formatNumber(value: number): string {
  return new Intl.NumberFormat(getLocale(), { maximumFractionDigits: 1 }).format(value)
}
