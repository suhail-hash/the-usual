import { afterEach, beforeEach, expect, test, vi } from 'vitest'
import { formatLength } from '../../features/cuts/cutValues'
import { daysAgo, daysAgoInText } from './daysAgo'
import { type Text, type TextKey } from './en'
import { getLanguage, setLanguage, startLanguage, type Language } from './language'
import { t, texts } from './t'

const day = 86_400_000
const saved = new Map<string, string>()
const html = { lang: '', dir: '' }

beforeEach(() => {
  saved.clear()
  vi.stubGlobal('localStorage', { getItem: (key: string) => saved.get(key) ?? null, setItem: (key: string, value: string) => saved.set(key, value) })
  vi.stubGlobal('document', { documentElement: html })
  vi.stubGlobal('navigator', { languages: ['fr-FR', 'de-AT', 'en-US'] })
})
afterEach(() => {
  setLanguage('en')
  vi.unstubAllGlobals()
})

const forms = (text: Text) => (typeof text === 'string' ? [text] : Object.values(text))
const blanks = (text: Text) => [...new Set(forms(text).flatMap((form) => form.match(/\{\w+\}/g) ?? []))].sort()

test('translations fill in the same blanks as the English text', () => {
  for (const language of ['ar', 'de'] as Language[]) {
    for (const [key, text] of Object.entries(texts.en)) {
      expect([language, key, ...blanks(texts[language][key as TextKey])]).toEqual([language, key, ...blanks(text)])
    }
  }
})
test('Arabic has a form for every plural rule', () => {
  for (const text of Object.values(texts.ar)) {
    if (typeof text !== 'string') expect(Object.keys(text)).toHaveLength(6)
  }
})
test('starts in the phone’s language until one is chosen', () => {
  startLanguage()
  expect(getLanguage()).toBe('de')
  setLanguage('ar')
  startLanguage()
  expect(getLanguage()).toBe('ar')
  expect(html).toEqual({ lang: 'ar', dir: 'rtl' })
})
test('Arabic counts correctly', () => {
  setLanguage('ar')
  const count = (n: number) => t('clients.count', { count: n })
  expect([1, 2, 3, 11].map(count)).toEqual(['زبون واحد', 'زبونان', '3 زبائن', '11 زبونًا'])
})
test('German keeps its capitals and decimal comma', () => {
  setLanguage('de')
  expect(formatLength(45)).toBe('4,5 cm')
  expect(daysAgo(0, 15 * day)).toBe('Vor 2 Wochen')
  expect(daysAgoInText(0, 15 * day)).toBe('vor 2 Wochen')
})
