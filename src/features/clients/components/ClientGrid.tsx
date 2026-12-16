import type { ClientSummary } from '../summarise'
import { ClientCard } from './ClientCard'

export function ClientGrid({ clients }: { clients: ClientSummary[] }) {
  return (
    <ul className="grid grid-cols-3 gap-x-2 gap-y-4">
      {clients.map((summary) => (
        <ClientCard key={summary.client.id} summary={summary} />
      ))}
    </ul>
  )
}
