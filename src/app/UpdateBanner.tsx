import { useRegisterSW } from 'virtual:pwa-register/react'
import { t } from '../shared/i18n/t'

/** Stores the app on the phone for offline use, and offers new versions when they arrive. */
export function UpdateBanner() {
  const {
    needRefresh: [needRefresh],
    updateServiceWorker,
  } = useRegisterSW({
    onRegisteredSW(_url, registration) {
      // An installed app is often resumed instead of reopened, so look for updates then too.
      document.addEventListener('visibilitychange', () => {
        if (document.visibilityState === 'visible' && navigator.onLine) {
          registration?.update().catch(() => {}) // Offline or flaky network: try next time.
        }
      })
    },
  })

  if (!needRefresh) return null
  return (
    <div
      role="status"
      className="fixed inset-x-4 bottom-[calc(6.5rem+env(safe-area-inset-bottom))] z-40 mx-auto flex max-w-md items-center justify-between gap-4 rounded-3xl bg-green-900 py-3 ps-5 pe-3 text-white shadow-xl"
    >
      <span>{t('update.ready')}</span>
      <button
        type="button"
        onClick={() => updateServiceWorker()}
        className="min-h-11 rounded-full bg-mint px-5 font-semibold text-green-900 active:scale-97"
      >
        {t('update.apply')}
      </button>
    </div>
  )
}
