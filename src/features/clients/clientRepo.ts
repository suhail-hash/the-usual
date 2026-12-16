import { db, type Client } from '../../shared/db/db'
import type { PreparedPhoto } from '../../shared/photos/preparePhoto'

/** The only file that knows how clients are stored. */

export function listClients(): Promise<Client[]> {
  return db.clients.orderBy('createdAt').reverse().toArray()
}

export async function addClient(name: string, photo?: PreparedPhoto): Promise<Client> {
  const client: Client = {
    id: crypto.randomUUID(),
    name: name.trim(),
    photoId: photo && crypto.randomUUID(),
    createdAt: Date.now(),
  }
  // A transaction saves both or neither, so a photo is never left without its client.
  await db.transaction('rw', db.clients, db.photos, async () => {
    if (photo && client.photoId) await db.photos.add({ id: client.photoId, ...photo })
    await db.clients.add(client)
  })
  return client
}
