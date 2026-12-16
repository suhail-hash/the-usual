import Dexie from 'dexie'
import { expect, test } from 'vitest'
import { saveProblem } from './saveProblem'

test('blames storage only when the phone said it was full', () => {
  const full = new DOMException('No room', 'QuotaExceededError')
  expect(saveProblem(full)).toContain('no space left')
  expect(saveProblem(new Dexie.AbortError('Aborted', full))).toContain('no space left')
  expect(saveProblem(new DOMException('Error preparing Blob', 'UnknownError'))).toContain('UnknownError: Error preparing Blob')
})
