import { useState } from 'react'
import { saveProblem } from './saveProblem'

/** Runs a save and tells the screen whether it is busy or why it failed. */
export function useSaving() {
  const [saving, setSaving] = useState(false)
  const [problem, setProblem] = useState<string>()

  /** Returns the result, or undefined when it failed. */
  async function run<T>(work: () => Promise<T>): Promise<{ result: T } | undefined> {
    setSaving(true)
    setProblem(undefined)
    try {
      return { result: await work().catch(() => tryAgain(work)) }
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

/** iPhones sometimes refuse one save and accept the next. Every save is all or nothing, so repeating it is safe. */
async function tryAgain<T>(work: () => Promise<T>): Promise<T> {
  await new Promise((resolve) => setTimeout(resolve, 400))
  return work()
}
