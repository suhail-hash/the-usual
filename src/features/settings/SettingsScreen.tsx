import { t } from '../../shared/i18n/t'
import { ErrorMessage } from '../../shared/ui/ErrorMessage'
import { Icon } from '../../shared/ui/Icon'
import { LanguageChoice } from '../../shared/ui/LanguageChoice'
import { Screen } from '../../shared/ui/Screen'
import { useGoBack } from '../../shared/ui/useGoBack'
import { BackupSection } from '../backup/BackupSection'
import { SampleRow } from '../samples/SampleRow'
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
        <div className="divide-y divide-line rounded-[1.375rem] bg-white">
          <button
            type="button"
            onClick={start}
            disabled={starting}
            className="flex min-h-15 w-full items-center justify-between px-4 text-start font-semibold"
          >
            {t('guide.open')}
            <Icon name="forward" className="size-6 text-green-600" />
          </button>
          <SampleRow />
        </div>
        <ErrorMessage>{problem}</ErrorMessage>
      </div>
    </Screen>
  )
}
