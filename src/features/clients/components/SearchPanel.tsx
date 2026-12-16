import { useState, type Ref } from 'react'
import { useNavigate } from 'react-router'
import { t } from '../../../shared/i18n/t'
import { Button } from '../../../shared/ui/Button'
import { Icon } from '../../../shared/ui/Icon'
import { searchClients } from '../searchClients'
import type { ClientSummary } from '../summarise'
import { ClientGrid } from './ClientGrid'

interface Props {
  clients: ClientSummary[]
  inputRef: Ref<HTMLInputElement>
  onClose: () => void
}

/** The field sits at the top here, because the phone's keyboard covers the bottom. */
export function SearchPanel({ clients, inputRef, onClose }: Props) {
  const [query, setQuery] = useState('')
  const navigate = useNavigate()
  const found = searchClients(clients, query)
  const name = query.trim()

  return (
    <div className="grid gap-5">
      <div className="flex items-center gap-3">
        <label className="flex h-14 min-w-0 flex-1 items-center gap-3 rounded-full bg-white px-5 shadow-sm outline-green-400 focus-within:outline-3">
          <Icon name="search" className="size-6 text-green-600" />
          <input
            ref={inputRef}
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder={t('search.label')}
            aria-label={t('search.label')}
            autoComplete="off"
            autoCorrect="off"
            enterKeyHint="search"
            dir="auto"
            className="min-w-0 flex-1 bg-transparent text-lg outline-none placeholder:text-muted"
          />
        </label>
        <button type="button" onClick={onClose} className="min-h-11 font-semibold text-green-600">
          {t('cancel')}
        </button>
      </div>
      {found.length > 0 ? (
        <ClientGrid clients={found} />
      ) : (
        <div className="grid gap-5 pt-8 text-center">
          <p className="text-lg text-muted">{t('search.none', { name })}</p>
          <Button icon="camera" onClick={() => navigate(`/clients/new?name=${encodeURIComponent(name)}`)}>
            {t('search.add', { name })}
          </Button>
        </div>
      )}
    </div>
  )
}
