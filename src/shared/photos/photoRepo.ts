import { db, type Photo, type StoredPhoto } from '../db/db'

/** Turns images into plain bytes. Do this before a transaction: waiting for it inside would end the transaction. */
export async function packPhoto({ id, full, thumb }: Photo): Promise<StoredPhoto> {
  return { id, full: await full.arrayBuffer(), thumb: await thumb.arrayBuffer() }
}

export function unpackPhoto({ id, full, thumb }: StoredPhoto): Photo {
  const image = (data: ArrayBuffer | Blob) => (data instanceof Blob ? data : new Blob([data], { type: 'image/jpeg' }))
  return { id, full: image(full), thumb: image(thumb) }
}

export async function getPhoto(id: string): Promise<Photo | undefined> {
  const stored = await db.photos.get(id)
  return stored && unpackPhoto(stored)
}
