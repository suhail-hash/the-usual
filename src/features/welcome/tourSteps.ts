import type { TextKey } from '../../shared/i18n/en'

export interface TourStep {
  /** The element to point at. Screens mark theirs with data-tour. */
  target: string
  text: TextKey
  /** The person taps the real button to go on. Otherwise the bubble has a "Next" button. */
  tap?: boolean
  /** Opens this page first. */
  path?: string
}

const marked = (name: string) => `[data-tour="${name}"]`

/** One visit from start to finish, with a made-up client. */
export const TOUR: TourStep[] = [
  { target: 'a[href$="/clients/sample-0"]', text: 'tour.face', tap: true, path: '/' },
  { target: marked('usual'), text: 'tour.usual' },
  { target: marked('new-cut'), text: 'tour.newCut', tap: true },
  { target: marked('top-more'), text: 'tour.change', tap: true },
  { target: marked('save-cut'), text: 'tour.save', tap: true },
  { target: marked('past-cuts'), text: 'tour.past' },
  { target: marked('add-client'), text: 'tour.add', path: '/' },
  { target: marked('settings'), text: 'tour.settings' },
]
