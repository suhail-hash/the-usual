import { useRef } from 'react'
import { t } from '../../shared/i18n/t'
import { useSamples } from './useSamples'

/** Shows the version. Five quick taps fill the app with 100 made-up clients, to test how it copes. */
export function VersionText() {
  const taps = useRef<number[]>([])
  const { add, saving } = useSamples()

  function countTap() {
    taps.current = [...taps.current, Date.now()].slice(-5)
    if (taps.current.length < 5 || taps.current[4]! - taps.current[0]! > 2000) return
    taps.current = []
    void add(100)
  }

  return (
    <p onClick={countTap} className={`mt-6 py-2 text-center text-sm text-muted select-none ${saving ? 'opacity-40' : ''}`}>
      {t('app.version')} {__APP_VERSION__}
    </p>
  )
}
