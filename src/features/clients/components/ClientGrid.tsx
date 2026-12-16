import type { Client } from '../../../shared/db/db'
import { ClientCard } from './ClientCard'

export function ClientGrid({ clients }: { clients: Client[] }) {
  return (
    <ul className="grid grid-cols-3 gap-x-2 gap-y-4">
      {clients.map((client) => (
        <ClientCard key={client.id} client={client} />
      ))}
    </ul>
  )
}
