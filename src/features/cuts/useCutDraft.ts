import { useState } from 'react'
import type { Side } from '../../shared/db/db'
import { preparePhoto } from '../../shared/photos/preparePhoto'
import type { CutDraft } from './cutRepo'

/** A cut while it is being filled in. Nothing is stored until the screen saves it. */
export function useCutDraft(start: () => CutDraft) {
  const [draft, setDraft] = useState(start)
  const [preparing, setPreparing] = useState(0)
  const [photoFailed, setPhotoFailed] = useState(false)

  function change(changes: Partial<CutDraft>) {
    setDraft((current) => ({ ...current, ...changes }))
  }

  async function pickPhoto(side: Side, file: File) {
    setPhotoFailed(false)
    setPreparing((count) => count + 1)
    try {
      const photo = await preparePhoto(file)
      setDraft((current) => ({ ...current, photos: { ...current.photos, [side]: { kind: 'new', photo } } }))
    } catch (error) {
      console.error('Could not open the photo', error)
      setPhotoFailed(true)
    } finally {
      setPreparing((count) => count - 1)
    }
  }

  return { draft, change, pickPhoto, preparing: preparing > 0, photoFailed }
}

export type CutDraftForm = ReturnType<typeof useCutDraft>
