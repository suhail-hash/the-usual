import type { Client } from '../../shared/db/db'
import { useSaving } from '../../shared/db/useSaving'
import type { PreparedPhoto } from '../../shared/photos/preparePhoto'
import { addClient, deleteClient, updateClient } from './clientRepo'
import type { CutDraft } from '../cuts/cutRepo'

/** Adding, changing and deleting clients. Each gives undefined when it failed. */
export function useClientActions() {
  const { run, saving, problem } = useSaving()
  return {
    saving,
    problem,
    add: (name: string, firstCut: CutDraft) =>
      run(async () => {
        const client = await addClient(name, firstCut)
        // Ask the phone not to clear our data when space runs low. It may say no.
        void navigator.storage?.persist?.()
        return client
      }),
    update: (client: Client, name: string, photo?: PreparedPhoto) => run(() => updateClient(client, name, photo)),
    remove: (id: string) => run(() => deleteClient(id)),
  }
}
