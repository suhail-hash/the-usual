import type { ReactNode } from 'react'
import { t } from '../i18n/t'
import { Icon, type IconName } from './Icon'

interface Props {
  title: string
  icon?: Extract<IconName, 'back' | 'close'>
  onBack: () => void
  children: ReactNode
}

/** A page with a round back button and a title. */
export function Screen({ title, icon = 'back', onBack, children }: Props) {
  return (
    <main className="appear mx-auto min-h-dvh max-w-md px-5 pt-[calc(1rem+env(safe-area-inset-top))] pb-[calc(1.25rem+env(safe-area-inset-bottom))]">
      <header className="mb-4 flex items-center gap-3.5">
        <button type="button" aria-label={t(icon)} onClick={onBack} className="grid size-11 shrink-0 place-items-center rounded-full bg-white">
          <Icon name={icon} />
        </button>
        <h1 className="text-2xl">{title}</h1>
      </header>
      {children}
    </main>
  )
}
