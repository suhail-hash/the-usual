import { expect, test } from 'vitest'
import { daysAgo } from './daysAgo'

const now = new Date(2026, 11, 16, 9).getTime()
const on = (day: number, hour = 12) => daysAgo(new Date(2026, 11, day, hour).getTime(), now)

test('counts calendar days', () => {
  expect(on(16, 1)).toBe('Today')
  expect(on(15, 23)).toBe('Yesterday')
  expect(on(12)).toBe('4 days ago')
})
test('switches to weeks', () => expect(on(2)).toBe('2 weeks ago'))
