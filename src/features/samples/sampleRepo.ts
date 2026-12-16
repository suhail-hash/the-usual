import { db, isSample, SAMPLE, type Client, type Cut, type Side, type StoredPhoto } from '../../shared/db/db'
import { t } from '../../shared/i18n/t'
import back from './photos/back.jpg'
import front from './photos/front.jpg'
import jonas from './photos/jonas.jpg'
import left from './photos/left.jpg'
import luis from './photos/luis.jpg'
import omar from './photos/omar.jpg'
import right from './photos/right.jpg'

const DAY = 86_400_000

interface Person {
  name: string
  photos: Partial<Record<Side, string>>
  /** One visit per number, newest first. */
  daysAgo: number[]
  settings: Cut['settings']
}

/** Made-up people with AI-made faces. */
const PEOPLE: Person[] = [
  {
    name: 'Marcus Reed',
    photos: { front, left, back, right },
    daysAgo: [21, 42],
    settings: {
      top: { kind: 'length', mm: 40 },
      sides: { kind: 'guard', guard: 2 },
      fade: { kind: 'fade', height: 'mid', from: 0, to: 1 },
      neckline: { kind: 'neckline', style: 'taper' },
    },
  },
  {
    name: 'Omar Haddad',
    photos: { front: omar },
    daysAgo: [3, 17],
    settings: { top: { kind: 'length', mm: 60 }, sides: { kind: 'guard', guard: 3 }, beard: { kind: 'guard', guard: 1.5 } },
  },
  {
    name: 'Jonas Weber',
    photos: { front: jonas },
    daysAgo: [6],
    settings: { top: { kind: 'guard', guard: 4 }, sides: { kind: 'guard', guard: 1 }, beard: { kind: 'shaved' } },
  },
  {
    name: 'Luis Ortega',
    photos: { front: luis },
    daysAgo: [9],
    settings: { top: { kind: 'length', mm: 80 }, neckline: { kind: 'neckline', style: 'round' } },
  },
]

export async function addSamples() {
  const clients: Client[] = []
  const cuts: Cut[] = []
  const photos: StoredPhoto[] = []

  for (const [index, { name, photos: sides, daysAgo, settings }] of PEOPLE.entries()) {
    const clientId = SAMPLE + index
    const photoIds: Cut['photoIds'] = {}
    for (const [side, url] of Object.entries(sides)) {
      const bytes = await (await fetch(url)).arrayBuffer()
      const id = `${clientId}-${side}`
      photos.push({ id, full: bytes, thumb: bytes })
      photoIds[side as Side] = id
    }
    const note = index === 0 ? t('cut.note.example') : ''
    for (const [visit, days] of daysAgo.entries()) {
      const date = Date.now() - days * DAY
      cuts.push({ id: `${clientId}-${visit}`, clientId, date, settings, note, photoIds: visit === 0 ? photoIds : {} })
    }
    clients.push({ id: clientId, name, createdAt: Date.now(), usualCutId: `${clientId}-0` })
  }

  await db.transaction('rw', db.clients, db.cuts, db.photos, async () => {
    await db.photos.bulkPut(photos)
    await db.cuts.bulkPut(cuts)
    await db.clients.bulkPut(clients)
  })
}

/** Removes the samples and everything saved for them. Real clients are not touched. */
export async function removeSamples() {
  await db.transaction('rw', db.clients, db.cuts, db.photos, async () => {
    const clients = (await db.clients.toArray()).filter((client) => isSample(client.id))
    const cuts = (await db.cuts.toArray()).filter((cut) => isSample(cut.clientId))
    await db.photos.bulkDelete([
      ...clients.flatMap((client) => client.photoId ?? []),
      ...cuts.flatMap((cut) => Object.values(cut.photoIds)),
    ])
    await db.cuts.bulkDelete(cuts.map((cut) => cut.id))
    await db.clients.bulkDelete(clients.map((client) => client.id))
  })
}
