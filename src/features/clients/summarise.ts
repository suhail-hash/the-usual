import type { Client, Cut } from '../../shared/db/db'
import { newestFirst, visitInterval } from '../cuts/cutRules'

export interface ClientSummary {
  client: Client
  lastCutAt?: number
  intervalDays?: number
  usual?: Cut
  /** The picture to recognise them by. */
  facePhotoId?: string
}

const lastSeen = ({ client, lastCutAt }: ClientSummary) => lastCutAt ?? client.createdAt

/** Joins clients with their cuts, last seen first. */
export function summarise(clients: Client[], cuts: Cut[]): ClientSummary[] {
  const byClient = new Map<string, Cut[]>()
  for (const cut of cuts) {
    const own = byClient.get(cut.clientId)
    if (own) own.push(cut)
    else byClient.set(cut.clientId, [cut])
  }
  return clients
    .map((client) => {
      const own = newestFirst(byClient.get(client.id) ?? [])
      const usual = own.find((cut) => cut.id === client.usualCutId)
      return {
        client,
        lastCutAt: own[0]?.date,
        intervalDays: visitInterval(own),
        usual,
        facePhotoId: client.photoId ?? usual?.photoIds.front ?? own.find((cut) => cut.photoIds.front)?.photoIds.front,
      }
    })
    .sort((a, b) => lastSeen(b) - lastSeen(a))
}
