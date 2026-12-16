import { db, type Photo } from '../db/db'

export function getPhoto(id: string): Promise<Photo | undefined> {
  return db.photos.get(id)
}
