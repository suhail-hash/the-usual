import type { Client } from '../../../shared/db/db'
import { daysAgo } from '../../../shared/i18n/daysAgo'
import { SavedPhoto } from '../../../shared/photos/SavedPhoto'

const photoShape = 'mb-2 aspect-[1/1.08] w-full rounded-[1.25rem]'

export function ClientCard({ client }: { client: Client }) {
  return (
    <li className="min-w-0">
      {client.photoId ? (
        <SavedPhoto id={client.photoId} size="thumb" alt="" className={photoShape} />
      ) : (
        <div
          aria-hidden="true"
          className={`grid place-items-center bg-green-100 font-display text-4xl font-bold text-green-600 ${photoShape}`}
        >
          {[...client.name][0]?.toUpperCase()}
        </div>
      )}
      <p dir="auto" className="truncate text-sm font-semibold">
        {client.name}
      </p>
      <p className="text-sm text-muted">{daysAgo(client.createdAt)}</p>
    </li>
  )
}
