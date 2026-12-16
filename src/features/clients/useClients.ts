import { useLiveQuery } from 'dexie-react-hooks'
import { listAllCuts } from '../cuts/cutRepo'
import { listClients } from './clientRepo'
import { summarise } from './summarise'

/** All clients, last seen first. Undefined while loading, and refreshed whenever something is saved. */
export function useClients() {
  return useLiveQuery(async () => summarise(await listClients(), await listAllCuts()))
}
