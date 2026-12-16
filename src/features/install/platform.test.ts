import { expect, test } from 'vitest'
import { getPlatform } from './platform'

const platform = (userAgent: string, maxTouchPoints = 0) => getPlatform({ userAgent, maxTouchPoints } as Navigator)

test('tells phones, tablets and computers apart', () => {
  expect(platform('Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X)', 5)).toBe('ios')
  expect(platform('Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7)', 5)).toBe('ios')
  expect(platform('Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7)')).toBe('computer')
  expect(platform('Mozilla/5.0 (Linux; Android 16; Pixel 9)', 5)).toBe('android')
  expect(platform('Mozilla/5.0 (Windows NT 10.0; Win64; x64)')).toBe('computer')
})
