import { en, type TextKey } from './en'

/** Every text on screen goes through here, so other languages can be added in one place. */
export function t(key: TextKey): string {
  return en[key]
}
