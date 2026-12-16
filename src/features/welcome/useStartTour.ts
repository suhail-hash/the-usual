import { useSaving } from '../../shared/db/useSaving'
import { startTour } from './tourState'

export function useStartTour() {
  const { run, saving, problem } = useSaving()
  return { start: () => run(startTour), starting: saving, problem }
}
