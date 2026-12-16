import { useState } from 'react'
import { Navigate, useParams } from 'react-router'
import { AREAS, type Area, type Cut } from '../../shared/db/db'
import { t } from '../../shared/i18n/t'
import { Button } from '../../shared/ui/Button'
import { DeleteButton } from '../../shared/ui/DeleteButton'
import { ErrorMessage } from '../../shared/ui/ErrorMessage'
import { Icon } from '../../shared/ui/Icon'
import { Screen } from '../../shared/ui/Screen'
import { useGoBack } from '../../shared/ui/useGoBack'
import { areaColour } from './components/areaColour'
import { PhotoSlots } from './components/PhotoSlots'
import { SettingSheet } from './components/SettingSheet'
import type { ClientCuts } from './cutRepo'
import { describe, KINDS, startValue } from './cutValues'
import { fromDateInput, toDateInput } from './dateInput'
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
  const { draft, change, pickPhoto, save, remove, preparing, saving, problem } = useCutForm(data, cut)
  const [area, setArea] = useState<Area>('top')
  const [sheetOpen, setSheetOpen] = useState(false)
  const alreadyUsual = cut !== undefined && cut.id === usual?.id

  function openArea(next: Area) {
    if (!draft.settings[next]) change({ settings: { ...draft.settings, [next]: startValue(KINDS[next][0]!) } })
    setArea(next)
    setSheetOpen(true)
  }

  async function handleSave() {
    if (await save()) goBack()
  }

  return (
    <Screen title={cut ? t('cut.edit') : t('cut.new')} icon="close" onBack={goBack}>
      <div className="grid gap-5">
        <PhotoSlots photos={draft.photos} onPick={pickPhoto} />

        <section>
          <h2 className="mb-2 text-xl">{t('cut.settings')}</h2>
          <ul className="divide-y divide-line rounded-[1.375rem] bg-white px-4">
            {AREAS.map((one) => {
              const value = draft.settings[one]
              const shown = value && describe(value)
              return (
                <li key={one}>
                  <button type="button" onClick={() => openArea(one)} className="flex min-h-15 w-full items-center gap-3 text-start">
                    <span className={`h-8 w-2 rounded-full ${areaColour[one]}`} />
                    <span className="flex-1">
                      <span className="block font-semibold">{t(`area.${one}`)}</span>
                      {shown?.detail && <span className="block text-sm text-muted">{shown.detail}</span>}
                    </span>
                    {shown ? (
                      <span dir="auto" className="font-display text-xl font-bold">{shown.text}</span>
                    ) : (
                      <span className="flex items-center gap-1 font-semibold text-green-600">
                        <Icon name="plus" className="size-5" />
                        {t('cut.notSet')}
                      </span>
                    )}
                  </button>
                </li>
              )
            })}
          </ul>
        </section>

        <label className="grid gap-2 font-semibold">
          {t('cut.note')}
          <textarea
            value={draft.note}
            onChange={(event) => change({ note: event.target.value })}
            placeholder={t('cut.note.example')}
            rows={2}
            dir="auto"
            className="w-full rounded-2xl border-2 border-line bg-white px-4 py-3 text-lg font-normal placeholder:text-muted focus:border-green-600"
          />
        </label>

        <label className="flex items-center justify-between gap-4 font-semibold">
          {t('cut.date')}
          <input
            type="date"
            required
            value={toDateInput(draft.date)}
            max={toDateInput(Date.now())}
            onChange={(event) => event.target.value && change({ date: fromDateInput(event.target.value) })}
            className="min-h-12 rounded-2xl border-2 border-line bg-white px-4 text-lg font-normal"
          />
        </label>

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
              checked={draft.isUsual}
              onChange={(event) => change({ isUsual: event.target.checked })}
              className="relative h-8 w-14 shrink-0 cursor-pointer appearance-none rounded-full bg-line transition-colors before:absolute before:start-1 before:top-1 before:size-6 before:rounded-full before:bg-white before:transition-transform checked:bg-green-600 checked:before:translate-x-6 rtl:checked:before:-translate-x-6"
            />
          </label>
        )}

        <ErrorMessage>{problem === 'photo' ? t('photo.failed') : problem === 'save' ? t('cut.failed') : undefined}</ErrorMessage>

        <Button icon="check" onClick={handleSave} disabled={preparing || saving}>
          {preparing ? t('photo.preparing') : saving ? t('cut.saving') : t('cut.save')}
        </Button>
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

      <SettingSheet
        area={area}
        value={draft.settings[area]}
        open={sheetOpen}
        onChange={(value) => change({ settings: { ...draft.settings, [area]: value } })}
        onClose={() => setSheetOpen(false)}
      />
    </Screen>
  )
}
