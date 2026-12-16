import { expect, test } from 'vitest'
import type { Cut } from '../../shared/db/db'
import { photosForUsual, probablyNext, spreadOverSides, visitInterval } from './cutRules'

const day = (n: number) => n * 86_400_000
const cut = (id: string, onDay: number, photoIds: Cut['photoIds'] = {}): Cut => ({
  id, clientId: 'c', date: day(onDay), settings: {}, note: '', photoIds,
})

test('needs two visits to know the interval', () => {
  expect(visitInterval([cut('a', 0)])).toBeUndefined()
  expect(visitInterval([cut('b', 21), cut('a', 0)])).toBe(21)
})
test('one long break does not change the interval', () =>
  expect(visitInterval([cut('a', 0), cut('b', 21), cut('c', 42), cut('d', 142)])).toBe(21))
test('two cuts on the same day are not an interval', () =>
  expect(visitInterval([cut('a', 3), cut('b', 3)])).toBeUndefined())

test('picks whoever is closest to being due', () => {
  const due = { name: 'due', lastCutAt: day(79), intervalDays: 21 }
  const early = { name: 'early', lastCutAt: day(84), intervalDays: 21 }
  expect(probablyNext([early, due], day(100))?.name).toBe('due')
})
test('picks nobody when everyone was here recently or long gone', () =>
  expect(probablyNext([{ lastCutAt: day(99), intervalDays: 21 }, { lastCutAt: day(1), intervalDays: 21 }, {}], day(100))).toBeUndefined())

test('fills missing sides from the newest other visit', () => {
  const usual = cut('usual', 10, { front: 'own' })
  const cuts = [usual, cut('old', 1, { back: 'old-back' }), cut('new', 20, { front: 'x', back: 'new-back' })]
  expect(photosForUsual(usual, cuts)).toEqual({ front: { photoId: 'own' }, back: { photoId: 'new-back', takenAt: day(20) } })
})

test('several photos fill the tapped side, then the empty ones', () => {
  expect(spreadOverSides(['a', 'b'], 'left', ['front'])).toEqual({ placed: [['left', 'a'], ['back', 'b']], next: 'right' })
  expect(spreadOverSides(['a', 'b', 'c'], 'right', ['front', 'left'])).toEqual({ placed: [['right', 'a'], ['back', 'b']], next: undefined })
})
