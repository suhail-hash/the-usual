import { Link } from 'react-router'
import { daysAgo } from '../../../shared/i18n/daysAgo'
import { SavedPhoto } from '../../../shared/photos/SavedPhoto'
import type { ClientSummary } from '../summarise'

const photoShape = 'mb-2 aspect-[1/1.08] w-full rounded-[1.25rem]'

export function ClientCard({ summary }: { summary: ClientSummary }) {
  const { client, lastCutAt, facePhotoId: photoId } = summary
  return (
    // Cards outside the screen are not drawn, which keeps long lists smooth.
    <li className="min-w-0 [contain-intrinsic-size:auto_11rem] [content-visibility:auto]">
      <Link to={`/clients/${client.id}`} className="block rounded-[1.25rem] transition-transform active:scale-97">
      {photoId ? (
        <SavedPhoto id={photoId} size="thumb" alt="" className={photoShape} />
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
      <p className="text-sm text-muted">{daysAgo(lastCutAt ?? client.createdAt)}</p>
      </Link>
    </li>
  )
}
