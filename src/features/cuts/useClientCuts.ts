import { useLiveQuery } from 'dexie-react-hooks'
import { getClientCuts } from './cutRepo'

/** A client with their cuts. Undefined while loading, null when the client is gone. */
export function useClientCuts(clientId: string) {
  return useLiveQuery(() => getClientCuts(clientId), [clientId])
}
