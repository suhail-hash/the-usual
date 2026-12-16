import { db, SIDES, type Client, type Cut, type CutSettings, type Side, type StoredPhoto } from '../../shared/db/db'
import { packPhoto } from '../../shared/photos/photoRepo'
import type { PreparedPhoto } from '../../shared/photos/preparePhoto'
import { newestFirst } from './cutRules'

/** The only file that knows how cuts are stored. */

export type DraftPhoto = { kind: 'saved'; photoId: string } | { kind: 'new'; photo: PreparedPhoto }
export type DraftPhotos = Partial<Record<Side, DraftPhoto>>

export interface CutDraft {
  date: number
  settings: CutSettings
  note: string
  photos: DraftPhotos
  isUsual: boolean
}

export interface ClientCuts {
  client: Client
  /** Newest first. */
  cuts: Cut[]
  usual?: Cut
}

export function listAllCuts(): Promise<Cut[]> {
  return db.cuts.toArray()
}

/** Null when the client does not exist (any more). */
export async function getClientCuts(clientId: string): Promise<ClientCuts | null> {
  const client = await db.clients.get(clientId)
  if (!client) return null
  const cuts = newestFirst(await db.cuts.where('clientId').equals(clientId).toArray())
  return { client, cuts, usual: cuts.find((cut) => cut.id === client.usualCutId) }
}

/** Adds a cut, or replaces the one with this id. */
export async function saveCut(clientId: string, draft: CutDraft, id: string = crypto.randomUUID()) {
  const photoIds: Cut['photoIds'] = {}
  const added: StoredPhoto[] = []
  for (const side of SIDES) {
    const photo = draft.photos[side]
    if (photo?.kind === 'saved') photoIds[side] = photo.photoId
    if (photo?.kind === 'new') {
      const stored = await packPhoto({ id: crypto.randomUUID(), ...photo.photo })
      photoIds[side] = stored.id
      added.push(stored)
    }
  }
  await db.transaction('rw', db.clients, db.cuts, db.photos, async () => {
    const before = await db.cuts.get(id)
    await db.photos.bulkAdd(added)
    const kept = new Set(Object.values(photoIds))
    await db.photos.bulkDelete(Object.values(before?.photoIds ?? {}).filter((photoId) => !kept.has(photoId)))

    const { date, settings, note } = draft
    await db.cuts.put({ id, clientId, date, settings, note: note.trim(), photoIds })
    if (draft.isUsual) await db.clients.update(clientId, { usualCutId: id })
  })
}

/** Deletes a cut and its photos. If it was the usual, the newest remaining cut takes over. */
export async function deleteCut(cut: Cut) {
  await db.transaction('rw', db.clients, db.cuts, db.photos, async () => {
    await db.photos.bulkDelete(Object.values(cut.photoIds))
    await db.cuts.delete(cut.id)
    const rest = await getClientCuts(cut.clientId)
    if (rest?.client.usualCutId === cut.id) {
      await db.clients.update(cut.clientId, { usualCutId: rest.cuts[0]?.id })
    }
  })
}
