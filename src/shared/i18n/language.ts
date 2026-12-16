export const LANGUAGES = {
  en: { name: 'English', dir: 'ltr' },
  ar: { name: 'العربية', dir: 'rtl' },
  de: { name: 'Deutsch', dir: 'ltr' },
} as const

export type Language = keyof typeof LANGUAGES

const KEY = 'language'
const listeners = new Set<() => void>()
let language: Language = 'en'
let locale = 'en'

export const getLanguage = () => language
/** For dates and numbers. Follows the phone's region, so an Arabic phone gets its own month names. */
export const getLocale = () => locale

/** Uses the saved choice, then the phone's languages, then English. Called once, before the first screen. */
export function startLanguage() {
  const saved = localStorage.getItem(KEY)
  const wanted = [saved, ...navigator.languages].map((tag) => tag?.split('-')[0])
  use(wanted.find(isLanguage) ?? 'en')
}

export function setLanguage(next: Language) {
  localStorage.setItem(KEY, next)
  use(next)
  for (const listener of listeners) listener()
}

export function onLanguageChange(listener: () => void) {
  listeners.add(listener)
  return () => void listeners.delete(listener)
}

function use(next: Language) {
  language = next
  const region = navigator.languages.find((tag) => tag.split('-')[0] === next) ?? next
  // The same digits and calendar everywhere, so a "#2" and a date look alike in every language.
  locale = new Intl.Locale(region, { numberingSystem: 'latn', calendar: 'gregory' }).toString()
  document.documentElement.lang = next
  document.documentElement.dir = LANGUAGES[next].dir
}

function isLanguage(tag: string | undefined): tag is Language {
  return tag !== undefined && Object.hasOwn(LANGUAGES, tag)
}
