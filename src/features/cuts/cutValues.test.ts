import { expect, test } from 'vitest'
import { describe as describeValue, nextGuard, nextLength } from './cutValues'

test('guards stop at both ends', () => {
  expect(nextGuard(1.5, 1)).toBe(2)
  expect(nextGuard(0, -1)).toBeUndefined()
  expect(nextGuard(8, 1)).toBeUndefined()
})
test('lengths move in half centimetres and land on round steps', () => {
  expect(describeValue({ kind: 'length', mm: nextLength(40, 1)! }).text).toBe('4.5 cm')
  expect(nextLength(38.1, 1)).toBe(40)
  expect(nextLength(38.1, -1)).toBe(35)
  expect(nextLength(5, -1)).toBeUndefined()
})
test('a guard also shows its length', () =>
  expect(describeValue({ kind: 'guard', guard: 2 })).toEqual({ text: '#2', detail: 'Clipper, 6 mm' }))
test('a fade shows its range', () =>
  expect(describeValue({ kind: 'fade', height: 'mid', from: 0, to: 1 })).toEqual({ text: '#0–1', detail: 'Mid' }))
