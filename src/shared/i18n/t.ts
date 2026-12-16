import { en, type Text, type TextKey } from './en'

const plurals = new Intl.PluralRules('en')

/** Every text on screen goes through here, so other languages can be added in one place. */
export function t(key: TextKey, values: Record<string, string | number> = {}): string {
  const text: Text = en[key]
  const template =
    typeof text === 'string' ? text : (text[plurals.select(Number(values.count))] ?? text.other)
  return template.replace(/\{(\w+)\}/g, (whole, name: string) => String(values[name] ?? whole))
}
