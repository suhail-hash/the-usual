import type { ClientSummary } from './summarise'

/** Makes "José" match "jose" and "أحمد" match "احمد". */
function simplify(text: string) {
  return text
    .normalize('NFD')
    .replace(/\p{M}/gu, '')
    .replace(/ى/g, 'ي')
    .replace(/ة/g, 'ه')
    .toLowerCase()
}

/** Keeps clients whose name contains every word typed, in any order. */
export function searchClients(clients: ClientSummary[], query: string): ClientSummary[] {
  const words = simplify(query).split(/\s+/).filter(Boolean)
  return clients.filter(({ client }) => {
    const name = simplify(client.name)
    return words.every((word) => name.includes(word))
  })
}
