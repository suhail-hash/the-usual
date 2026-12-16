import { useLiveQuery } from 'dexie-react-hooks'
import { useSaving } from '../../shared/db/useSaving'
import { addSamples, hasSamples, removeSamples } from './sampleRepo'

export function useSamples() {
  const { run, saving, problem } = useSaving()
  const loaded = useLiveQuery(hasSamples)
  return { saving, problem, loaded, add: (count?: number) => run(() => addSamples(count)), remove: () => run(removeSamples) }
}
