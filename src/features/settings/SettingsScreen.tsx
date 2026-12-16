import { t } from '../../shared/i18n/t'
import { Screen } from '../../shared/ui/Screen'
import { useGoBack } from '../../shared/ui/useGoBack'
import { BackupSection } from '../backup/BackupSection'

export function SettingsScreen() {
  return (
    <Screen title={t('settings.title')} onBack={useGoBack('/')}>
      <BackupSection />
    </Screen>
  )
}
