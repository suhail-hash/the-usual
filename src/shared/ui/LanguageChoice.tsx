import { getLanguage, LANGUAGES, setLanguage, type Language } from '../i18n/language'
import { t } from '../i18n/t'
import { Choice } from './Choice'

const languages = (Object.keys(LANGUAGES) as Language[]).map((value) => ({ value, label: LANGUAGES[value].name }))

export function LanguageChoice() {
  return <Choice label={t('settings.language')} options={languages} value={getLanguage()} onChange={setLanguage} />
}
