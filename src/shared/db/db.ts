import Dexie, { type Table } from 'dexie'

export interface Client {
  id: string
  name: string
  /** Missing when the client did not want a photo. */
  photoId?: string
  createdAt: number
  /** Points at one cut, so a client can never have two usuals. */
  usualCutId?: string
}

/** Ids of the made-up clients start with this. */
export const SAMPLE = 'sample-'
export const isSample = (clientId: string) => clientId.startsWith(SAMPLE)

export const AREAS = ['top', 'sides', 'fade', 'neckline', 'beard'] as const
export type Area = (typeof AREAS)[number]

export const SIDES = ['front', 'left', 'back', 'right'] as const
export type Side = (typeof SIDES)[number]

/**
 * How one area was cut. "kind" is the tag: after checking it, TypeScript knows
 * which other fields exist. Nothing here depends on language or units.
 */
export type CutValue =
  | { kind: 'guard'; guard: number }
  | { kind: 'length'; mm: number }
  | { kind: 'fade'; height: 'low' | 'mid' | 'high'; from: number; to: number }
  | { kind: 'neckline'; style: 'taper' | 'round' | 'square' }
  | { kind: 'shaved' }

export type CutSettings = Partial<Record<Area, CutValue>>

export interface Cut {
  id: string
  clientId: string
  date: number
  settings: CutSettings
  note: string
  photoIds: Partial<Record<Side, string>>
}

/** The images live apart from the clients, so lists never carry heavy data around. */
export interface Photo {
  id: string
  full: Blob
  thumb: Blob
}

/**
 * A photo as it lies in the database: plain bytes, because iPhones can fail to store Blobs.
 * Photos saved before version 0.5.1 are still Blobs.
 */
export interface StoredPhoto {
  id: string
  full: ArrayBuffer | Blob
  thumb: ArrayBuffer | Blob
}

class UsualDb extends Dexie {
  clients!: Table<Client, string>
  photos!: Table<StoredPhoto, string>
  cuts!: Table<Cut, string>

  constructor() {
    super('the-usual')
    // Never edit a version that is already on someone's phone. Add version(2) below it.
    this.version(1).stores({
      clients: 'id, createdAt',
      photos: 'id',
    })
    this.version(2).stores({ cuts: 'id, clientId' })
  }
}

export const db = new UsualDb()
