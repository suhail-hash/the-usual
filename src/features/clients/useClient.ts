import { useLiveQuery } from 'dexie-react-hooks'
import { getClient } from './clientRepo'

/** One client. Undefined while loading, null when they are gone. */
export function useClient(id: string) {
  return useLiveQuery(() => getClient(id), [id])
}
