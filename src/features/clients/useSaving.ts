import { useState } from 'react'
import { saveProblem } from '../../shared/db/saveProblem'

/** Runs a save and tells the screen whether it is busy or has failed. */
export function useSaving() {
  const [saving, setSaving] = useState(false)
  const [problem, setProblem] = useState<string>()

  /** Returns the result, or undefined when it failed. */
  async function run<T>(work: () => Promise<T>): Promise<{ result: T } | undefined> {
    setSaving(true)
    setProblem(undefined)
    try {
      return { result: await work() }
    } catch (error) {
      console.error('Could not save', error)
      setProblem(saveProblem(error))
      return undefined
    } finally {
      setSaving(false)
    }
  }

  return { run, saving, problem }
}
