import { ar } from './ar'
import { de } from './de'
import { en, type Text, type TextKey } from './en'
import { getLanguage, type Language } from './language'

// The type makes a missing translation a build error.
export const texts: Record<Language, Record<TextKey, Text>> = { en, ar, de }

/** Every text on screen goes through here. */
export function t(key: TextKey, values: Record<string, string | number> = {}): string {
  const language = getLanguage()
  const text = texts[language][key]
  const template =
    typeof text === 'string'
      ? text
      : (text[new Intl.PluralRules(language).select(Number(values.count))] ?? text.other)
  return template.replace(/\{(\w+)\}/g, (whole, name: string) => {
    const value = values[name] ?? whole
    return typeof value === 'string' && language === 'ar' ? isolate(value) : String(value)
  })
}

/** Keeps a Latin name or "#0–1" in its own order inside Arabic text. The marks are invisible. */
export function isolate(text: string): string {
  return `\u2068${text}\u2069`
}
