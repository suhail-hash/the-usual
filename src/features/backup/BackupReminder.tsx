import { Link } from 'react-router'
import { isSample, type Client } from '../../shared/db/db'
import { t } from '../../shared/i18n/t'
import { Icon } from '../../shared/ui/Icon'
import { needsBackup } from './backupRules'
import { getLastBackup } from './lastBackup'

export function BackupReminder({ clients }: { clients: Client[] }) {
  if (!needsBackup(clients.filter((client) => !isSample(client.id)), getLastBackup())) return null
  return (
    <Link to="/settings" className="mt-2 flex items-center gap-3 rounded-2xl bg-coral-soft px-4 py-3 font-semibold text-coral">
      <Icon name="save" />
      {t('backup.remind')}
    </Link>
  )
}
