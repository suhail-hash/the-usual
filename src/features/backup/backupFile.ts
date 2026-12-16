import * as v from 'valibot'
import type { Client, Cut, Photo } from '../../shared/db/db'

/**
 * A backup is one file: a short mark, the length of the list, the list itself, then all images.
 *
 *   THEUSUAL | length | { clients, cuts, photos: [{ id, full: 180000, thumb: 21000 }] } | images…
 *
 * The images are not read into memory, so a backup with thousands of photos still fits.
 */
const MARK = 'THEUSUAL'
const START = MARK.length + 4

export interface BackupData {
  savedAt: number
  clients: Client[]
  cuts: Cut[]
  photos: Photo[]
}

export type BackupProblem = 'notABackup' | 'damaged' | 'tooNew'

export class BackupError extends Error {
  constructor(readonly problem: BackupProblem) {
    super(`Backup cannot be used: ${problem}`)
  }
}

export function writeBackup({ savedAt, clients, cuts, photos }: BackupData): Blob {
  const list = new TextEncoder().encode(
    JSON.stringify({
      version: 1,
      savedAt,
      clients,
      cuts,
      photos: photos.map(({ id, full, thumb }) => ({ id, full: full.size, thumb: thumb.size })),
    }),
  )
  const length = new DataView(new ArrayBuffer(4))
  length.setUint32(0, list.length)
  return new Blob([MARK, length.buffer, list, ...photos.flatMap(({ full, thumb }) => [full, thumb])], {
    type: 'application/octet-stream',
  })
}

/** Reads a backup and checks all of it before anything is saved. Throws a BackupError if it is no good. */
export async function readBackup(file: Blob): Promise<BackupData> {
  if ((await file.slice(0, MARK.length).text()) !== MARK) throw new BackupError('notABackup')
  if (file.size < START) throw new BackupError('damaged')
  const listEnd = START + new DataView(await file.slice(MARK.length, START).arrayBuffer()).getUint32(0)
  const { photos: sizes, ...rest } = parseList(await file.slice(START, listEnd).text())

  let position = listEnd
  const take = (size: number) => file.slice(position, (position += size), 'image/jpeg')
  const photos = sizes.map(({ id, full, thumb }) => ({ id, full: take(full), thumb: take(thumb) }))
  // A download that was cut off is shorter than its own list says.
  if (position !== file.size) throw new BackupError('damaged')

  const known = new Set(rest.clients.map((client) => client.id))
  if (rest.cuts.some((cut) => !known.has(cut.clientId))) throw new BackupError('damaged')
  return { ...rest, photos }
}

function parseList(text: string) {
  let json: unknown
  try {
    json = JSON.parse(text)
  } catch {
    throw new BackupError('damaged')
  }
  if (v.is(v.object({ version: v.pipe(v.number(), v.minValue(2)) }), json)) throw new BackupError('tooNew')
  const result = v.safeParse(List, json)
  if (!result.success) throw new BackupError('damaged')
  return result.output
}

// What a good list looks like. A file can come from anywhere, so nothing in it is trusted.
const id = v.pipe(v.string(), v.minLength(1))
const time = v.pipe(v.number(), v.finite())
const size = v.pipe(v.number(), v.integer(), v.minValue(0))
const guard = v.pipe(v.number(), v.minValue(0), v.maxValue(8))

const CutValue = v.variant('kind', [
  v.object({ kind: v.literal('guard'), guard }),
  v.object({ kind: v.literal('length'), mm: v.pipe(v.number(), v.minValue(0), v.maxValue(1000)) }),
  v.object({ kind: v.literal('fade'), height: v.picklist(['low', 'mid', 'high']), from: guard, to: guard }),
  v.object({ kind: v.literal('neckline'), style: v.picklist(['taper', 'round', 'square']) }),
  v.object({ kind: v.literal('shaved') }),
])

const List = v.object({
  version: v.literal(1),
  savedAt: time,
  clients: v.array(
    v.object({ id, name: v.string(), createdAt: time, photoId: v.optional(id), usualCutId: v.optional(id) }),
  ),
  cuts: v.array(
    v.object({
      id,
      clientId: id,
      date: time,
      note: v.string(),
      settings: v.partial(
        v.object({ top: CutValue, sides: CutValue, fade: CutValue, neckline: CutValue, beard: CutValue }),
      ),
      photoIds: v.partial(v.object({ front: id, left: id, back: id, right: id })),
    }),
  ),
  photos: v.array(v.object({ id, full: size, thumb: size })),
})
