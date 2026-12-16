import { Navigate, useParams } from 'react-router'
import type { Cut } from '../../shared/db/db'
import { t } from '../../shared/i18n/t'
import { BottomBar } from '../../shared/ui/BottomBar'
import { Button } from '../../shared/ui/Button'
import { DeleteButton } from '../../shared/ui/DeleteButton'
import { ErrorMessage } from '../../shared/ui/ErrorMessage'
import { Icon } from '../../shared/ui/Icon'
import { Screen } from '../../shared/ui/Screen'
import { useGoBack } from '../../shared/ui/useGoBack'
import { CutFields } from './components/CutFields'
import type { ClientCuts } from './cutRepo'
import { markSaved } from './justSaved'
import { useClientCuts } from './useClientCuts'
import { useCutForm } from './useCutForm'

/** Saves a new cut, or edits an old one when the address names it. */
export function CutFormScreen() {
  const { clientId = '', cutId } = useParams()
  const data = useClientCuts(clientId)
  if (data === null) return <Navigate to="/" replace />
  if (!data) return null
  const cut = data.cuts.find((one) => one.id === cutId)
  if (cutId && !cut) return <Navigate to={`/clients/${clientId}`} replace />
  return <CutForm data={data} cut={cut} />
}

function CutForm({ data, cut }: { data: ClientCuts; cut?: Cut }) {
  const { client, usual } = data
  const goBack = useGoBack(`/clients/${client.id}`)
  const { form, save, remove, saving, problem } = useCutForm(data, cut)
  const alreadyUsual = cut !== undefined && cut.id === usual?.id

  return (
    <Screen title={cut ? t('cut.edit') : t('cut.new')} icon="close" onBack={goBack}>
      <div className="grid gap-5 pb-28">
        <CutFields form={form} />

        {alreadyUsual ? (
          <p className="flex items-center gap-2 font-semibold text-green-600">
            <Icon name="check" />
            {t('cut.isUsual', { name: client.name })}
          </p>
        ) : (
          <label className="flex min-h-11 cursor-pointer items-center justify-between gap-4 font-semibold">
            {t('cut.makeUsual', { name: client.name })}
            <input
              type="checkbox"
              role="switch"
              checked={form.draft.isUsual}
              onChange={(event) => form.change({ isUsual: event.target.checked })}
              className="relative h-8 w-14 shrink-0 cursor-pointer appearance-none rounded-full bg-line transition-colors before:absolute before:start-1 before:top-1 before:size-6 before:rounded-full before:bg-white before:transition-transform checked:bg-green-600 checked:before:translate-x-6 rtl:checked:before:-translate-x-6"
            />
          </label>
        )}

        {cut && (
          <DeleteButton
            label={t('cut.delete')}
            title={t('cut.delete.title')}
            text={t('cut.delete.text')}
            onDelete={async () => {
              if (await remove()) goBack()
            }}
          />
        )}
      </div>

      <BottomBar>
        <ErrorMessage>{problem ? t('cut.failed', { reason: problem }) : form.photoFailed ? t('photo.failed') : undefined}</ErrorMessage>
        <Button
          data-tour="save-cut"
          icon="check"
          disabled={form.preparing || saving}
          onClick={async () => {
            if (!(await save())) return
            if (!cut) markSaved(client.id)
            goBack()
          }}
        >
          {form.preparing ? t('photo.preparing') : saving ? t('cut.saving') : t('cut.save')}
        </Button>
      </BottomBar>
    </Screen>
  )
}
