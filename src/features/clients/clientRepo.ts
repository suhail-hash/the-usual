import { db, type Client } from '../../shared/db/db'
import { packPhoto } from '../../shared/photos/photoRepo'
import { isEmptyDraft, packCut, storeCut, type CutDraft } from '../cuts/cutRepo'
import type { PreparedPhoto } from '../../shared/photos/preparePhoto'

/** The only file that knows how clients are stored. */

export function listClients(): Promise<Client[]> {
  return db.clients.orderBy('createdAt').reverse().toArray()
}

/** Saves a client together with their first cut, if anything about it was filled in. */
export async function addClient(name: string, firstCut?: CutDraft): Promise<Client> {
  const client: Client = { id: crypto.randomUUID(), name: name.trim(), createdAt: Date.now() }
  const packed = firstCut && !isEmptyDraft(firstCut) ? await packCut(client.id, firstCut) : undefined
  // A transaction saves everything or nothing, so a cut is never left without its client.
  await db.transaction('rw', db.clients, db.cuts, db.photos, async () => {
    await db.clients.add(client)
    if (packed) await storeCut(packed)
  })
  return client
}

/** Changes the name and, when a new one is given, the photo. */
export async function updateClient(client: Client, name: string, photo?: PreparedPhoto) {
  const stored = photo && (await packPhoto({ id: crypto.randomUUID(), ...photo }))
  await db.transaction('rw', db.clients, db.photos, async () => {
    const changes: Partial<Client> = { name: name.trim() }
    if (stored) {
      changes.photoId = await db.photos.add(stored)
      if (client.photoId) await db.photos.delete(client.photoId)
    }
    await db.clients.update(client.id, changes)
  })
}

/** Removes the client with all their cuts and photos. */
export async function deleteClient(id: string) {
  await db.transaction('rw', db.clients, db.cuts, db.photos, async () => {
    const client = await db.clients.get(id)
    const cuts = await db.cuts.where('clientId').equals(id).toArray()
    const photoIds = cuts.flatMap((cut) => Object.values(cut.photoIds))
    if (client?.photoId) photoIds.push(client.photoId)
    await db.photos.bulkDelete(photoIds)
    await db.cuts.bulkDelete(cuts.map((cut) => cut.id))
    await db.clients.delete(id)
  })
}
