import { useSaving } from '../../shared/db/useSaving'
import { addSamples, removeSamples } from './sampleRepo'

export function useSamples() {
  const { run, saving, problem } = useSaving()
  return { saving, problem, add: () => run(addSamples), remove: () => run(removeSamples) }
}
