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

const FIRST = ['Adam', 'Bilal', 'Carlos', 'David', 'Emre', 'Felix', 'Hassan', 'Ivan', 'Karim', 'Leon']
const LAST = ['Aydin', 'Becker', 'Costa', 'Farouk', 'Haddad', 'Klein', 'Nasser', 'Novak', 'Silva', 'Yilmaz']

/** The four people above, then as many more as asked for, with regular visits. */
function makePeople(count: number): Person[] {
  return Array.from({ length: count }, (_, i) => {
    const person = PEOPLE[i % PEOPLE.length]!
    if (i < PEOPLE.length) return person
    const every = 14 + (i % 4) * 7
    const last = 1 + (i % 40)
    return {
      ...person,
      name: `${FIRST[i % 10]} ${LAST[Math.floor(i / 10) % 10]}`,
      daysAgo: Array.from({ length: 6 }, (_, visit) => last + visit * every),
    }
  })
}

export function hasSamples(): Promise<boolean> {
  return db.clients.where('id').startsWith(SAMPLE).count().then((count) => count > 0)
}

export async function addSamples(count = PEOPLE.length) {
  const clients: Client[] = []
  const cuts: Cut[] = []
  const photos: StoredPhoto[] = []

  for (const [index, { name, photos: sides, daysAgo, settings }] of makePeople(count).entries()) {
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
