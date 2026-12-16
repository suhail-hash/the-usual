// Draws the PNG icons from favicon.svg. Run again after changing the logo:
//   node scripts/make-icons.mjs
import { readFile } from 'node:fs/promises'
import sharp from 'sharp'

const svg = await readFile('public/favicon.svg', 'utf8')
// Phones round the corners themselves, so these icons fill the whole square.
const square = Buffer.from(svg.replace(' rx="115"', ''))

for (const [file, size] of [
  ['apple-touch-icon.png', 180],
  ['icon-192.png', 192],
  ['icon-512.png', 512],
]) {
  await sharp(square, { density: 300 }).resize(size, size).png().toFile(`public/${file}`)
}
