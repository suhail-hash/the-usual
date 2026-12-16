import { useState } from 'react'
import { AREAS, type Area } from '../../../shared/db/db'
import { t } from '../../../shared/i18n/t'
import { Icon } from '../../../shared/ui/Icon'
import { KINDS, startValue } from '../cutValues'
import { fromDateInput, toDateInput } from '../dateInput'
import type { CutDraftForm } from '../useCutDraft'
import { PhotoSlots } from './PhotoSlots'
import { SettingRow } from './SettingRow'
import { SettingSheet } from './SettingSheet'

interface Props {
  form: CutDraftForm
  /** A new client starts with their photos. Later visits start with the settings, and photos are an extra. */
  isFirst?: boolean
}

/** Photos, settings, note and date: the same fields for a new client and for every later cut. */
export function CutFields({ form: { draft, change, pickPhoto }, isFirst = false }: Props) {
  const [area, setArea] = useState<Area>('top')
  const [sheetOpen, setSheetOpen] = useState(false)
  const [addingPhotos, setAddingPhotos] = useState(isFirst || Object.keys(draft.photos).length > 0)

  function openArea(next: Area) {
    if (!draft.settings[next]) {
      const kind = KINDS[next][0]!
      change({ settings: { ...draft.settings, [next]: startValue(kind) } })
      // Numbers get their plus and minus in the list itself, so nothing needs to open.
      if (kind === 'guard' || kind === 'length') return
    }
    setArea(next)
    setSheetOpen(true)
  }

  const photos = addingPhotos ? (
    <section>
      <h2 className="text-xl">{t('cut.photos')}</h2>
      <p className="mb-2.5 text-sm text-muted">{isFirst ? t('cut.photos.first') : t('cut.photos.later')}</p>
      <PhotoSlots photos={draft.photos} onPick={pickPhoto} />
    </section>
  ) : (
    <button
      type="button"
      onClick={() => setAddingPhotos(true)}
      className="flex min-h-16 w-full items-center gap-3 rounded-[1.375rem] bg-white px-4 py-3 text-start"
    >
      <Icon name="camera" className="size-6 text-green-600" />
      <span>
        <span className="block font-semibold">{t('cut.photos.add')}</span>
        <span className="block text-sm text-muted">{t('cut.photos.later')}</span>
      </span>
    </button>
  )

  return (
    <>
      {isFirst && photos}

      <section>
        <h2 className="mb-2 text-xl">{t('cut.settings')}</h2>
        <ul className="divide-y divide-line rounded-[1.375rem] bg-white px-4">
          {AREAS.map((one) => (
            <SettingRow
              key={one}
              area={one}
              value={draft.settings[one]}
              onChange={(value) => change({ settings: { ...draft.settings, [one]: value } })}
              onOpen={() => openArea(one)}
            />
          ))}
        </ul>
      </section>

      {!isFirst && photos}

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

      <SettingSheet
        area={area}
        value={draft.settings[area]}
        open={sheetOpen}
        onChange={(value) => change({ settings: { ...draft.settings, [area]: value } })}
        onClose={() => setSheetOpen(false)}
      />
    </>
  )
}
