import { expect, test } from 'vitest'
import type { Cut } from '../../shared/db/db'
import { summarise } from './summarise'

const DAY = 86_400_000
const cut = (clientId: string, day: number, photoIds: Cut['photoIds'] = {}): Cut => ({ id: `${clientId}-${day}`, clientId, date: day * DAY, settings: {}, note: '', photoIds })

test('joins clients with their cuts, last seen first', () => {
  const clients = [
    { id: 'a', name: 'A', createdAt: 0, usualCutId: 'a-1' },
    { id: 'b', name: 'B', createdAt: 0 },
  ]
  const [first, second] = summarise(clients, [cut('a', 1, { front: 'face' }), cut('b', 9), cut('a', 4)])
  expect(first?.client.id).toBe('b')
  expect(second).toMatchObject({ lastCutAt: 4 * DAY, intervalDays: 3, facePhotoId: 'face', usual: { id: 'a-1' } })
})
test('100 clients with 50 cuts each take no noticeable time', () => {
  const clients = Array.from({ length: 100 }, (_, i) => ({ id: String(i), name: String(i), createdAt: 0 }))
  const cuts = clients.flatMap(({ id }) => Array.from({ length: 50 }, (_, day) => cut(id, day)))
  const start = performance.now()
  summarise(clients, cuts)
  const ms = performance.now() - start
  expect(ms).toBeLessThan(200)
})
