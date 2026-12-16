import { t } from '../../shared/i18n/t'
import { ErrorMessage } from '../../shared/ui/ErrorMessage'
import { Icon } from '../../shared/ui/Icon'
import { LanguageChoice } from '../../shared/ui/LanguageChoice'
import { Screen } from '../../shared/ui/Screen'
import { useGoBack } from '../../shared/ui/useGoBack'
import { BackupSection } from '../backup/BackupSection'
import { useStartTour } from '../welcome/useStartTour'

export function SettingsScreen() {
  const { start, starting, problem } = useStartTour()
  return (
    <Screen title={t('settings.title')} onBack={useGoBack('/')}>
      <div className="grid gap-8">
        <section className="grid gap-3">
          <h2 className="text-xl">{t('settings.language')}</h2>
          <LanguageChoice />
        </section>
        <BackupSection />
        <button
          type="button"
          onClick={start}
          disabled={starting}
          className="flex min-h-15 items-center justify-between rounded-[1.375rem] bg-white px-4 font-semibold"
        >
          {t('guide.open')}
          <Icon name="forward" className="size-5 text-muted" />
        </button>
        <ErrorMessage>{problem}</ErrorMessage>
      </div>
    </Screen>
  )
}
