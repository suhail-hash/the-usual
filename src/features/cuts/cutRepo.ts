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

interface PackedCut {
  cut: Cut
  newPhotos: StoredPhoto[]
  isUsual: boolean
}

/** Gets a draft ready to store. Photos are unpacked here, because waiting for them would end a transaction. */
export async function packCut(clientId: string, draft: CutDraft, id: string = crypto.randomUUID()): Promise<PackedCut> {
  const { date, settings, note, photos, isUsual } = draft
  const photoIds: Cut['photoIds'] = {}
  const newPhotos: StoredPhoto[] = []
  for (const side of SIDES) {
    const photo = photos[side]
    if (photo?.kind === 'saved') photoIds[side] = photo.photoId
    if (photo?.kind === 'new') {
      const stored = await packPhoto({ id: crypto.randomUUID(), ...photo.photo })
      photoIds[side] = stored.id
      newPhotos.push(stored)
    }
  }
  return { cut: { id, clientId, date, settings, note: note.trim(), photoIds }, newPhotos, isUsual }
}

/** Stores a cut with its photos, all or nothing. Can also run inside a larger transaction. */
export async function storeCut({ cut, newPhotos, isUsual }: PackedCut) {
  await db.transaction('rw', db.clients, db.cuts, db.photos, async () => {
    const before = await db.cuts.get(cut.id)
    await db.photos.bulkAdd(newPhotos)
    const kept = new Set(Object.values(cut.photoIds))
    await db.photos.bulkDelete(Object.values(before?.photoIds ?? {}).filter((photoId) => !kept.has(photoId)))
    await db.cuts.put(cut)
    if (isUsual) await db.clients.update(cut.clientId, { usualCutId: cut.id })
  })
}

/** Adds a cut, or replaces the one with this id. */
export async function saveCut(clientId: string, draft: CutDraft, id?: string) {
  await storeCut(await packCut(clientId, draft, id))
}

/** True when nothing about the haircut was filled in. */
export function isEmptyDraft({ settings, note, photos }: CutDraft): boolean {
  return !note.trim() && Object.keys(settings).length === 0 && Object.keys(photos).length === 0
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
