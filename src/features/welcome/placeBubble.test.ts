import { expect, test } from 'vitest'
import { placeBubble } from './placeBubble'

const target = (top: number, height: number) => ({ top, height, left: 0, width: 100 })

test('the bubble goes where there is room', () => {
  expect(placeBubble(target(20, 44), 800)).toEqual({ top: 80, arrow: 'up' })
  expect(placeBubble(target(700, 60), 800)).toEqual({ bottom: 116, arrow: 'down' })
  expect(placeBubble(target(100, 600), 800)).toEqual({ bottom: 16 })
})
