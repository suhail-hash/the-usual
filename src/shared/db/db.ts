import Dexie, { type Table } from 'dexie'

export interface Client {
  id: string
  name: string
  /** Missing when the client did not want a photo. */
  photoId?: string
  createdAt: number
}

/** The images live apart from the clients, so lists never carry heavy data around. */
export interface Photo {
  id: string
  full: Blob
  thumb: Blob
}

class UsualDb extends Dexie {
  clients!: Table<Client, string>
  photos!: Table<Photo, string>

  constructor() {
    super('the-usual')
    // Never edit a version that is already on someone's phone. Add version(2) below it.
    this.version(1).stores({
      clients: 'id, createdAt',
      photos: 'id',
    })
  }
}

export const db = new UsualDb()
