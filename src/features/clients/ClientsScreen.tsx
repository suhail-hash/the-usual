import { t } from '../../shared/i18n/t'
import { Icon } from '../../shared/ui/Icon'

export function ClientsScreen() {
  return (
    <main className="mx-auto flex min-h-dvh max-w-md flex-col px-5 pt-[calc(1rem+env(safe-area-inset-top))] pb-[calc(1.25rem+env(safe-area-inset-bottom))]">
      <h1 className="py-2 text-[2rem] leading-tight">{t('clients.title')}</h1>
      <div className="flex flex-1 flex-col items-center justify-center gap-4 text-center">
        <div className="mb-2 flex items-center gap-2.5 text-green-600" aria-hidden="true">
          <EmptyPhoto className="h-23 w-19" />
          <EmptyPhoto className="h-33 w-28 bg-green-100">
            <Icon name="camera" className="size-9" />
          </EmptyPhoto>
          <EmptyPhoto className="h-23 w-19" />
        </div>
        <h2 className="text-[2rem] leading-tight">{t('clients.empty.title')}</h2>
        <p className="max-w-80 text-lg text-muted">{t('clients.empty.text')}</p>
      </div>
      <p className="text-center text-sm text-muted">
        {t('app.version')} {__APP_VERSION__}
      </p>
    </main>
  )
}

function EmptyPhoto({ className, children }: { className: string; children?: React.ReactNode }) {
  return (
    <div className={`grid place-items-center rounded-2xl border-2 border-dashed border-green-200 ${className}`}>
      {children}
    </div>
  )
}
