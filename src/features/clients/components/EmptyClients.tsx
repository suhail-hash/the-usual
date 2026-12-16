import type { ReactNode } from 'react'
import { t } from '../../../shared/i18n/t'
import { SampleButton } from '../../samples/SampleButton'
import { Icon } from '../../../shared/ui/Icon'

export function EmptyClients() {
  return (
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
      <SampleButton />
    </div>
  )
}

function EmptyPhoto({ className, children }: { className: string; children?: ReactNode }) {
  return (
    <div className={`grid place-items-center rounded-2xl border-2 border-dashed border-green-200 ${className}`}>
      {children}
    </div>
  )
}
