import 'fake-indexeddb/auto'
import { beforeEach, expect, test } from 'vitest'
import { db } from '../../shared/db/db'
import { addClient, deleteClient } from '../clients/clientRepo'
import { deleteCut, getClientCuts, saveCut, type CutDraft } from './cutRepo'

const photo = () => ({ kind: 'new' as const, photo: { full: new Blob(['f']), thumb: new Blob(['t']) } })
const draft = (changes: Partial<CutDraft> = {}): CutDraft => ({ date: 1, settings: {}, note: '', photos: {}, isUsual: true, ...changes })
let clientId: string

beforeEach(async () => {
  await Promise.all([db.clients.clear(), db.cuts.clear(), db.photos.clear()])
  clientId = (await addClient('Marcus')).id
})

test('a new usual replaces the old one', async () => {
  await saveCut(clientId, draft(), 'first')
  await saveCut(clientId, draft({ date: 2 }), 'second')
  expect((await getClientCuts(clientId))?.usual?.id).toBe('second')
})
test('a different cut leaves the usual alone', async () => {
  await saveCut(clientId, draft(), 'first')
  await saveCut(clientId, draft({ date: 2, isUsual: false }), 'second')
  expect((await getClientCuts(clientId))?.usual?.id).toBe('first')
})
test('replacing a photo removes the old one', async () => {
  await saveCut(clientId, draft({ photos: { front: photo(), back: photo() } }), 'cut')
  const { front } = (await db.cuts.get('cut'))!.photoIds
  await saveCut(clientId, draft({ photos: { front: { kind: 'saved', photoId: front! }, back: photo() } }), 'cut')
  expect(await db.photos.count()).toBe(2)
  expect(await db.photos.get(front!)).toBeDefined()
})
test('deleting the usual hands over to the newest cut', async () => {
  await saveCut(clientId, draft({ isUsual: false, date: 1 }), 'old')
  await saveCut(clientId, draft({ isUsual: false, date: 2 }), 'newer')
  await saveCut(clientId, draft({ date: 3, photos: { front: photo() } }), 'usual')
  await deleteCut((await db.cuts.get('usual'))!)
  expect((await getClientCuts(clientId))?.usual?.id).toBe('newer')
  expect(await db.photos.count()).toBe(0)
})
test('deleting a client leaves nothing behind', async () => {
  await saveCut(clientId, draft({ photos: { front: photo() } }))
  await deleteClient(clientId)
  expect([await db.clients.count(), await db.cuts.count(), await db.photos.count()]).toEqual([0, 0, 0])
})
