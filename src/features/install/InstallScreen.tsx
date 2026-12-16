import { useState, useSyncExternalStore } from 'react'
import { t } from '../../shared/i18n/t'
import { Button } from '../../shared/ui/Button'
import { Icon, type IconName } from '../../shared/ui/Icon'
import { LanguageChoice } from '../../shared/ui/LanguageChoice'
import { acceptInstallOffer, getInstallOffer, onInstallOffer } from './installPrompt'
import { getPlatform } from './platform'

/** For phones that opened the link in a browser. Explains how to get the icon. */
export function InstallScreen({ onSkip }: { onSkip: () => void }) {
  const offer = useSyncExternalStore(onInstallOffer, getInstallOffer)
  const [installed, setInstalled] = useState(false)
  const ios = getPlatform() === 'ios'

  return (
    <main className="appear mx-auto grid min-h-dvh max-w-md content-between gap-6 px-5 pt-[calc(1rem+env(safe-area-inset-top))] pb-[calc(1rem+env(safe-area-inset-bottom))]">
      <LanguageChoice />
      <div className="grid gap-4">
        <img src={`${import.meta.env.BASE_URL}icon-192.png`} alt="" className="size-20 rounded-[1.25rem]" />
        <h1 className="text-[2rem] leading-tight">{t('install.title')}</h1>
        <p className="text-lg text-muted">{t('install.text')}</p>
        {installed ? (
          <p role="status" className="rounded-2xl bg-mint p-4 font-semibold text-green-900">{t('install.done')}</p>
        ) : offer ? (
          <Button icon="plus" onClick={async () => setInstalled(await acceptInstallOffer())}>
            {t('install.button')}
          </Button>
        ) : (
          <ol className="grid gap-2">
            <Step icon={ios ? 'share' : 'menu'} text={ios ? t('install.ios.1') : t('install.android.1')} />
            <Step icon="addSquare" text={ios ? t('install.ios.2') : t('install.android.2')} />
            <Step icon="check" text={t('install.open')} />
          </ol>
        )}
        <p className="text-sm text-muted">{ios ? t('install.ios.hint') : t('install.android.hint')}</p>
      </div>
      <button type="button" onClick={onSkip} className="min-h-12 font-semibold text-green-600">
        {t('install.skip')}
      </button>
    </main>
  )
}

function Step({ icon, text }: { icon: IconName; text: string }) {
  return (
    <li className="flex items-center gap-3.5 rounded-[1.375rem] bg-white p-3.5">
      <span className="grid size-11 shrink-0 place-items-center rounded-2xl bg-green-100 text-green-600">
        <Icon name={icon} />
      </span>
      <span>{text}</span>
    </li>
  )
}
