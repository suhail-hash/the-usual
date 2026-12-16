import { useLiveQuery } from 'dexie-react-hooks'
import { listClients } from './clientRepo'

/** All clients, newest first. Undefined while loading, and refreshed whenever one is saved. */
export function useClients() {
  return useLiveQuery(listClients)
}
