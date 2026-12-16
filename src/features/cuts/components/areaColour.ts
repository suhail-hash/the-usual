import type { Area } from '../../../shared/db/db'

/** From dark at the top of the head to light at the bottom. */
export const areaColour: Record<Area, string> = {
  top: 'bg-green-900',
  sides: 'bg-green-600',
  fade: 'bg-green-400',
  neckline: 'bg-mint',
  beard: 'bg-green-200',
}
