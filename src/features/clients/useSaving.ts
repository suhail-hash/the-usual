import { useState } from 'react'

/** Runs a save and tells the screen whether it is busy or has failed. */
export function useSaving() {
  const [status, setStatus] = useState<'idle' | 'saving' | 'failed'>('idle')

  /** Returns the result, or undefined when it failed. */
  async function run<T>(work: () => Promise<T>): Promise<{ result: T } | undefined> {
    setStatus('saving')
    try {
      const result = await work()
      setStatus('idle')
      return { result }
    } catch (error) {
      console.error('Could not save', error)
      setStatus('failed')
      return undefined
    }
  }

  return { run, saving: status === 'saving', failed: status === 'failed' }
}
