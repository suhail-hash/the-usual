import 'fake-indexeddb/auto'
import { beforeEach, expect, test, vi } from 'vitest'
import { db } from '../../shared/db/db'
import { addClient, listClients } from './clientRepo'

const photo = { full: new Blob(['big']), thumb: new Blob(['small']) }

beforeEach(async () => {
  await db.clients.clear()
  await db.photos.clear()
})

test('saves a client with a trimmed name and their photo', async () => {
  const client = await addClient('  Marcus Reed ', photo)
  expect(client.name).toBe('Marcus Reed')
  expect(await db.photos.get(client.photoId!)).toBeDefined()
})

test('saves a client without a photo', async () => {
  const client = await addClient('Omar')
  expect(client.photoId).toBeUndefined()
  expect(await db.photos.count()).toBe(0)
})

test('lists the newest client first', async () => {
  vi.spyOn(Date, 'now').mockReturnValueOnce(1).mockReturnValueOnce(2)
  await addClient('First')
  await addClient('Second')
  expect((await listClients()).map((client) => client.name)).toEqual(['Second', 'First'])
})

test('keeps no photo behind when saving the client fails', async () => {
  vi.spyOn(db.clients, 'add').mockRejectedValueOnce(new Error('full'))
  await expect(addClient('Marcus', photo)).rejects.toThrow()
  expect(await db.photos.count()).toBe(0)
})
