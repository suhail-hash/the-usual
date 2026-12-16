import type { Cut, Side } from '../../shared/db/db'
import { useSaving } from '../../shared/db/useSaving'
import { deleteCut, saveCut, type ClientCuts, type CutDraft } from './cutRepo'
import { useCutDraft } from './useCutDraft'

/** Starts from the cut being edited, or fills a new one in from the usual. */
function startDraft({ usual }: ClientCuts, cut?: Cut): CutDraft {
  if (!cut) {
    return { date: Date.now(), settings: usual?.settings ?? {}, note: usual?.note ?? '', photos: {}, isUsual: !usual }
  }
  const photos: CutDraft['photos'] = {}
  for (const [side, photoId] of Object.entries(cut.photoIds)) photos[side as Side] = { kind: 'saved', photoId }
  return { date: cut.date, settings: cut.settings, note: cut.note, photos, isUsual: cut.id === usual?.id }
}

export function useCutForm(data: ClientCuts, cut?: Cut) {
  const form = useCutDraft(() => startDraft(data, cut))
  const { run, saving, problem } = useSaving()
  return {
    form,
    saving,
    problem,
    save: () => run(() => saveCut(data.client.id, form.draft, cut?.id)),
    remove: () => run(async () => cut && deleteCut(cut)),
  }
}
