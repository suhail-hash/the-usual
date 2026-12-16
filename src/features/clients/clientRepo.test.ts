import 'fake-indexeddb/auto'
import { beforeEach, expect, test, vi } from 'vitest'
import { db } from '../../shared/db/db'
import { getClientCuts } from '../cuts/cutRepo'
import { addClient, listClients } from './clientRepo'

const front = { kind: 'new' as const, photo: { full: new Blob(['big']), thumb: new Blob(['small']) } }
const firstCut = { date: 1, settings: {}, note: '', photos: { front }, isUsual: true }

beforeEach(async () => {
  await db.clients.clear()
  await db.cuts.clear()
  await db.photos.clear()
})

test('saves a client together with their first cut and photo', async () => {
  const client = await addClient('  Marcus Reed ', firstCut)
  expect(client.name).toBe('Marcus Reed')
  const data = await getClientCuts(client.id)
  expect(data?.usual?.date).toBe(1)
  expect(await db.photos.get(data!.usual!.photoIds.front!)).toBeDefined()
})

test('a name alone saves no empty cut', async () => {
  const client = await addClient('Omar', { ...firstCut, photos: {} })
  expect((await getClientCuts(client.id))?.cuts).toEqual([])
})

test('lists the newest client first', async () => {
  vi.spyOn(Date, 'now').mockReturnValueOnce(1).mockReturnValueOnce(2)
  await addClient('First')
  await addClient('Second')
  expect((await listClients()).map((client) => client.name)).toEqual(['Second', 'First'])
})

test('keeps nothing behind when saving the cut fails', async () => {
  vi.spyOn(db.cuts, 'put').mockRejectedValueOnce(new Error('full'))
  await expect(addClient('Marcus', firstCut)).rejects.toThrow()
  expect([await db.clients.count(), await db.photos.count()]).toEqual([0, 0])
})
