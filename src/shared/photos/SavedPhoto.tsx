import { useLiveQuery } from 'dexie-react-hooks'
import { getPhoto } from './photoRepo'
import { useBlobUrl } from './useBlobUrl'

interface Props {
  id: string
  size: 'full' | 'thumb'
  alt: string
  className?: string
}

export function SavedPhoto({ id, size, alt, className = '' }: Props) {
  const photo = useLiveQuery(() => getPhoto(id), [id])
  const url = useBlobUrl(photo?.[size])
  // Until the photo is ready, an empty box of the same size keeps the page from jumping.
  if (!url) return <div className={`bg-green-100 ${className}`} />
  return <img src={url} alt={alt} decoding="async" className={`object-cover ${className}`} />
}
