import 'fake-indexeddb/auto'
import { beforeEach, expect, test, vi } from 'vitest'
import { db, type Cut } from '../../shared/db/db'
import { getPhoto } from '../../shared/photos/photoRepo'
import { createBackup, readBackup, restoreBackup } from './backupRepo'
import { needsBackup } from './backupRules'

const cut: Cut = {
  id: 'cut', clientId: 'marcus', date: 5, note: 'Cowlick', photoIds: { back: 'back' },
  settings: { top: { kind: 'length', mm: 40 }, fade: { kind: 'fade', height: 'mid', from: 0, to: 1 } },
}
const empty = () => Promise.all([db.clients.clear(), db.cuts.clear(), db.photos.clear()])
const problemWith = (file: Blob) => readBackup(file).then(() => 'none', (error) => error.problem)

beforeEach(async () => {
  await empty()
  await db.clients.add({ id: 'marcus', name: 'Marcus', createdAt: 1, photoId: 'face', usualCutId: 'cut' })
  await db.cuts.add(cut)
  await db.photos.bulkAdd([
    { id: 'face', full: new Blob(['big face']), thumb: new Blob(['face']) },
    { id: 'back', full: new Blob(['big back']), thumb: new Blob(['back']) },
  ])
})

test('everything comes back on an empty phone', async () => {
  const file = await createBackup()
  await empty()
  expect(await restoreBackup(await readBackup(file))).toEqual({ clients: 1, cuts: 1 })
  expect((await db.clients.get('marcus'))?.usualCutId).toBe('cut')
  expect(await db.cuts.get('cut')).toEqual(cut)
  // Photos from before 0.5.1 are Blobs. Everything saved now is plain bytes.
  expect((await db.photos.get('back'))?.full).not.toBeInstanceOf(Blob)
  expect(await (await getPhoto('back'))!.full.text()).toBe('big back')
  expect(await (await getPhoto('face'))!.thumb.text()).toBe('face')
})
test('restoring never changes what is already here', async () => {
  const file = await createBackup()
  await db.clients.update('marcus', { name: 'Marcus Reed' })
  expect(await restoreBackup(await readBackup(file))).toEqual({ clients: 0, cuts: 0 })
  expect((await db.clients.get('marcus'))?.name).toBe('Marcus Reed')
  expect(await db.photos.count()).toBe(2)
})
test('a failed restore leaves nothing behind', async () => {
  const file = await createBackup()
  await empty()
  vi.spyOn(db.cuts, 'bulkAdd').mockRejectedValueOnce(new Error('full'))
  await expect(restoreBackup(await readBackup(file))).rejects.toThrow()
  expect([await db.clients.count(), await db.photos.count()]).toEqual([0, 0])
})
test('refuses files that are not a good backup', async () => {
  const file = await createBackup()
  // latin1 keeps every byte as it is, so only the replaced words change.
  const bytes = Buffer.from(await file.arrayBuffer()).toString('latin1')
  const withChange = (from: string, to: string) => new Blob([Buffer.from(bytes.replace(from, to), 'latin1')])
  expect(await problemWith(new Blob(['holiday photo']))).toBe('notABackup')
  expect(await problemWith(new Blob(['THEUSUAL']))).toBe('damaged')
  expect(await problemWith(file.slice(0, file.size - 3))).toBe('damaged')
  expect(await problemWith(withChange('"length"', '"lasers"'))).toBe('damaged')
  expect(await problemWith(withChange('"version":1', '"version":2'))).toBe('tooNew')
})
test('reminds after two weeks without a backup', () => {
  const day = 86_400_000
  const clients = [{ id: 'a', name: 'A', createdAt: 0 }]
  expect(needsBackup([], undefined, 99 * day)).toBe(false)
  expect(needsBackup(clients, undefined, 10 * day)).toBe(false)
  expect(needsBackup(clients, undefined, 15 * day)).toBe(true)
  expect(needsBackup(clients, 10 * day, 15 * day)).toBe(false)
})
