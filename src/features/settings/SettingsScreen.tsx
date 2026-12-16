import { getLanguage, LANGUAGES, setLanguage, type Language } from '../../shared/i18n/language'
import { t } from '../../shared/i18n/t'
import { Choice } from '../../shared/ui/Choice'
import { Screen } from '../../shared/ui/Screen'
import { useGoBack } from '../../shared/ui/useGoBack'
import { BackupSection } from '../backup/BackupSection'

const languages = (Object.keys(LANGUAGES) as Language[]).map((value) => ({ value, label: LANGUAGES[value].name }))

export function SettingsScreen() {
  return (
    <Screen title={t('settings.title')} onBack={useGoBack('/')}>
      <div className="grid gap-8">
        <section className="grid gap-3">
          <h2 className="text-xl">{t('settings.language')}</h2>
          <Choice label={t('settings.language')} options={languages} value={getLanguage()} onChange={setLanguage} />
        </section>
        <BackupSection />
      </div>
    </Screen>
  )
}
