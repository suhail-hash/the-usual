import { useRef, useState } from 'react'
import { flushSync } from 'react-dom'
import { useNavigate } from 'react-router'
import { t } from '../../shared/i18n/t'
import { Button } from '../../shared/ui/Button'
import { Icon } from '../../shared/ui/Icon'
import { BackupReminder } from '../backup/BackupReminder'
import { probablyNext } from '../cuts/cutRules'
import { SampleBanner } from '../samples/SampleBanner'
import { ClientGrid } from './components/ClientGrid'
import { EmptyClients } from './components/EmptyClients'
import { NextClientHero } from './components/NextClientHero'
import { SearchPanel } from './components/SearchPanel'
import { useClients } from './useClients'

export function ClientsScreen() {
  const clients = useClients()
  const [searching, setSearching] = useState(false)
  const searchInput = useRef<HTMLInputElement>(null)
  const navigate = useNavigate()
  const next = clients && probablyNext(clients)

  function openSearch() {
    // iPhones only open the keyboard during the tap itself, so the field must exist right away.
    flushSync(() => setSearching(true))
    searchInput.current?.focus()
    window.scrollTo(0, 0)
  }

  return (
    <main className="appear mx-auto flex min-h-dvh max-w-md flex-col px-5 pt-[calc(1rem+env(safe-area-inset-top))] pb-[calc(8rem+env(safe-area-inset-bottom))]">
      {searching && clients ? (
        <SearchPanel clients={clients} inputRef={searchInput} onClose={() => setSearching(false)} />
      ) : (
        <>
          <div className="flex items-center justify-between gap-3">
            <h1 className="py-2 text-[2rem] leading-tight">{t('clients.title')}</h1>
            <button
              type="button"
              aria-label={t('settings.title')}
              data-tour="settings"
              onClick={() => navigate('/settings')}
              className="grid size-11 shrink-0 place-items-center rounded-full bg-white"
            >
              <Icon name="settings" />
            </button>
          </div>
          {clients && <BackupReminder clients={clients.map(({ client }) => client)} />}
          {clients && <SampleBanner clients={clients.map(({ client }) => client)} />}
          {clients?.length === 0 && <EmptyClients />}
          {clients && clients.length > 0 && (
            <>
              {next && <NextClientHero summary={next} />}
              <div className="mt-5 mb-3.5 flex items-baseline justify-between">
                <h2 className="text-xl">{t('clients.recent')}</h2>
                <span className="text-sm text-muted">{t('clients.count', { count: clients.length })}</span>
              </div>
              <ClientGrid clients={clients} />
            </>
          )}
          <p className="mt-8 text-center text-sm text-muted">
            {t('app.version')} {__APP_VERSION__}
          </p>
        </>
      )}

      {!searching && clients && (
        <div className="pointer-events-none fixed inset-x-0 bottom-0 bg-linear-to-t from-bg from-55% to-transparent pt-11 pb-[calc(1.25rem+env(safe-area-inset-bottom))]">
          <div className="pointer-events-auto mx-auto flex max-w-md gap-2.5 px-5">
            {clients.length === 0 ? (
              <Button icon="camera" onClick={() => navigate('/clients/new')}>
                {t('clients.empty.add')}
              </Button>
            ) : (
              <>
                <button
                  type="button"
                  onClick={openSearch}
                  className="flex h-15 flex-1 items-center gap-3 rounded-full bg-white px-5.5 text-lg text-muted shadow-lg shadow-green-900/15"
                >
                  <Icon name="search" className="size-6 text-green-600" />
                  {t('search.label')}
                </button>
                <button
                  type="button"
                  aria-label={t('clients.add')}
                  data-tour="add-client"
                  onClick={() => navigate('/clients/new')}
                  className="grid size-15 place-items-center rounded-full bg-green-600 text-white shadow-lg shadow-green-900/25 transition-transform active:scale-95"
                >
                  <Icon name="camera" />
                </button>
              </>
            )}
          </div>
        </div>
      )}
    </main>
  )
}
