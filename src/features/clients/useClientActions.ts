import type { Client } from '../../shared/db/db'
import type { PreparedPhoto } from '../../shared/photos/preparePhoto'
import { addClient, deleteClient, updateClient } from './clientRepo'
import { useSaving } from './useSaving'

/** Adding, changing and deleting clients. Each gives undefined when it failed. */
export function useClientActions() {
  const { run, saving, problem } = useSaving()
  return {
    saving,
    problem,
    add: (name: string, photo?: PreparedPhoto) =>
      run(async () => {
        const client = await addClient(name, photo)
        // Ask the phone not to clear our data when space runs low. It may say no.
        void navigator.storage?.persist?.()
        return client
      }),
    update: (client: Client, name: string, photo?: PreparedPhoto) => run(() => updateClient(client, name, photo)),
    remove: (id: string) => run(() => deleteClient(id)),
  }
}
