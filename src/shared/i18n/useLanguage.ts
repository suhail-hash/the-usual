import { useSyncExternalStore } from 'react'
import { getLanguage, onLanguageChange } from './language'

export function useLanguage() {
  return useSyncExternalStore(onLanguageChange, getLanguage)
}
