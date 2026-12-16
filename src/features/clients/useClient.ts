import { useLiveQuery } from 'dexie-react-hooks'
import { getClientCuts } from '../cuts/cutRepo'
import { summarise } from './summarise'

/** One client. Undefined while loading, null when they are gone. */
export function useClient(id: string) {
  return useLiveQuery(async () => {
    const data = await getClientCuts(id)
    return data && (summarise([data.client], data.cuts)[0] ?? null)
  }, [id])
}
