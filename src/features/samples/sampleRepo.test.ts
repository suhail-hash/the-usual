import 'fake-indexeddb/auto'
import { expect, test, vi } from 'vitest'
import { db } from '../../shared/db/db'
import { createBackup, readBackup } from '../backup/backupRepo'
import { addClient } from '../clients/clientRepo'
import { addSamples, removeSamples } from './sampleRepo'

test('samples stay out of backups and leave nothing behind', async () => {
  vi.stubGlobal('fetch', async () => new Response('face'))
  const front = { kind: 'new' as const, photo: { full: new Blob(['f']), thumb: new Blob(['t']) } }
  await addClient('Real', { date: 1, settings: {}, note: '', photos: { front }, isUsual: true })
  await addSamples()
  expect(await db.clients.count()).toBe(5)

  const backup = await readBackup(await createBackup())
  expect(backup.clients.map((client) => client.name)).toEqual(['Real'])
  expect([backup.cuts.length, backup.photos.length]).toEqual([1, 1])

  await addSamples(100)
  expect(await db.clients.count()).toBe(101)
  expect(new Set((await db.clients.toArray()).map((client) => client.name)).size).toBe(101)

  await removeSamples()
  expect([await db.clients.count(), await db.cuts.count(), await db.photos.count()]).toEqual([1, 1, 1])
})
