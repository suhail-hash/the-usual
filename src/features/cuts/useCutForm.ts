import { useState } from 'react'
import type { Cut, Side } from '../../shared/db/db'
import { saveProblem } from '../../shared/db/saveProblem'
import { preparePhoto } from '../../shared/photos/preparePhoto'
import { deleteCut, saveCut, type ClientCuts, type CutDraft } from './cutRepo'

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
  const [draft, setDraft] = useState(() => startDraft(data, cut))
  const [preparing, setPreparing] = useState(0)
  const [saving, setSaving] = useState(false)
  const [problem, setProblem] = useState<{ kind: 'photo' } | { kind: 'save'; reason: string }>()

  function change(changes: Partial<CutDraft>) {
    setDraft((current) => ({ ...current, ...changes }))
  }

  async function pickPhoto(side: Side, file: File) {
    setProblem(undefined)
    setPreparing((count) => count + 1)
    try {
      const photo = await preparePhoto(file)
      setDraft((current) => ({ ...current, photos: { ...current.photos, [side]: { kind: 'new', photo } } }))
    } catch (error) {
      console.error('Could not open the photo', error)
      setProblem({ kind: 'photo' })
    } finally {
      setPreparing((count) => count - 1)
    }
  }

  /** Runs a change in the database and returns whether it worked. */
  async function store(work: () => Promise<void>) {
    setProblem(undefined)
    setSaving(true)
    try {
      await work()
      return true
    } catch (error) {
      console.error('Could not change the cut', error)
      setProblem({ kind: 'save', reason: saveProblem(error) })
      return false
    } finally {
      setSaving(false)
    }
  }

  const save = () => store(() => saveCut(data.client.id, draft, cut?.id))
  const remove = () => store(async () => cut && deleteCut(cut))

  return { draft, change, pickPhoto, save, remove, preparing: preparing > 0, saving, problem }
}
