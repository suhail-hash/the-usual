import { daysAgoInText } from '../../shared/i18n/daysAgo'
import { formatDate } from '../../shared/i18n/formatDate'
import { formatNumber } from '../../shared/i18n/formatNumber'
import { t } from '../../shared/i18n/t'
import { Button } from '../../shared/ui/Button'
import { ErrorMessage } from '../../shared/ui/ErrorMessage'
import { Icon } from '../../shared/ui/Icon'
import { Sheet } from '../../shared/ui/Sheet'
import { canShare } from './handOverFile'
import { useBackup } from './useBackup'
import { useRestore } from './useRestore'

export function BackupSection() {
  const backup = useBackup()
  const restore = useRestore()
  const file = backup.state.step === 'ready' ? backup.state.file : undefined
  const found = restore.state.step === 'asking' || restore.state.step === 'busy' ? restore.state.backup : undefined
  const preparing = backup.state.step === 'preparing'
  const row = 'relative flex min-h-18 w-full cursor-pointer items-center justify-between gap-4 py-3 text-start'

  let restoreResult: string | undefined
  if (restore.state.step === 'done') {
    const { clients, cuts } = restore.state
    if (clients > 0) restoreResult = t('restore.done', { count: clients })
    else restoreResult = cuts > 0 ? t('restore.doneCuts', { count: cuts }) : t('restore.nothing')
  }

  let restoreProblem: string | undefined
  if (restore.state.step === 'failed') {
    const { state } = restore
    restoreProblem = state.problem === 'failed' ? t('restore.failed', { reason: state.reason }) : t(`restore.${state.problem}`)
  }

  return (
    <section className="grid gap-3">
      <h2 className="text-xl">{t('backup.title')}</h2>
      <div className="divide-y divide-line rounded-[1.375rem] bg-white px-4">
        <button type="button" onClick={backup.prepare} disabled={preparing} className={row}>
          <span>
            <span className="block font-semibold">{t('backup.save')}</span>
            <span className="block text-sm text-muted">
              {preparing
                ? t('backup.preparing')
                : backup.lastBackupAt
                  ? t('backup.last', { ago: daysAgoInText(backup.lastBackupAt) })
                  : t('backup.never')}
            </span>
          </span>
          <Icon name="save" className="size-6 text-green-600" />
        </button>
        <label className={`${row} outline-green-400 focus-within:outline-3`}>
          <span>
            <span className="block font-semibold">{t('restore.open')}</span>
            <span className="block text-sm text-muted">{t('restore.open.hint')}</span>
          </span>
          <Icon name="restore" className="size-6 text-green-600" />
          {/* No "accept": iPhones would grey out our own file ending. */}
          <input
            type="file"
            className="sr-only"
            onChange={(event) => {
              const chosen = event.target.files?.[0]
              event.target.value = ''
              if (chosen) void restore.open(chosen)
            }}
          />
        </label>
      </div>

      <div role="status" className="font-semibold text-green-600 empty:hidden">
        {restoreResult ?? (backup.state.step === 'saved' ? t('backup.saved') : null)}
      </div>
      <ErrorMessage>{backup.state.step === 'failed' ? t('backup.failed') : undefined}</ErrorMessage>
      <ErrorMessage>{restoreProblem}</ErrorMessage>
      <p className="text-sm text-muted">{t('backup.text')}</p>

      <Sheet title={t('backup.ready')} open={!!file} onClose={() => file && backup.cancel()}>
        {file && (
          <>
            <p className="pb-2 text-lg text-muted">{t('backup.ready.text', { size: formatNumber(Math.max(0.1, file.size / 1_000_000)) })}</p>
            <Button icon="save" onClick={() => backup.handOver(file)}>
              {canShare(file) ? t('backup.store') : t('backup.download')}
            </Button>
          </>
        )}
      </Sheet>

      <Sheet title={t('restore.title')} open={!!found} onClose={() => restore.state.step === 'asking' && restore.cancel()}>
        {found && (
          <>
            <p className="pb-2 text-lg text-muted">
              {t('restore.text', { count: found.clients.length, date: formatDate(found.savedAt) })}
            </p>
            <Button icon="restore" disabled={restore.state.step === 'busy'} onClick={() => restore.start(found)}>
              {restore.state.step === 'busy' ? t('restore.busy') : t('restore.start')}
            </Button>
          </>
        )}
      </Sheet>
    </section>
  )
}
