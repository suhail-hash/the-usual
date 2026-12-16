import { useState } from 'react'
import { saveProblem } from '../../shared/db/saveProblem'
import { BackupError, type BackupData, type BackupProblem } from './backupFile'
import { readBackup, restoreBackup } from './backupRepo'

type State =
  | { step: 'idle' }
  | { step: 'asking' | 'busy'; backup: BackupData }
  | { step: 'done'; clients: number; cuts: number }
  | { step: 'failed'; problem: BackupProblem }
  | { step: 'failed'; problem: 'failed'; reason: string }

export function useRestore() {
  const [state, setState] = useState<State>({ step: 'idle' })

  function fail(error: unknown) {
    console.error('Could not restore the backup', error)
    setState(
      error instanceof BackupError
        ? { step: 'failed', problem: error.problem }
        : { step: 'failed', problem: 'failed', reason: saveProblem(error) },
    )
  }

  /** Reads and checks the file, then waits for a yes. */
  async function open(file: File) {
    try {
      setState({ step: 'asking', backup: await readBackup(file) })
    } catch (error) {
      fail(error)
    }
  }

  async function start(backup: BackupData) {
    setState({ step: 'busy', backup })
    try {
      setState({ step: 'done', ...(await restoreBackup(backup)) })
    } catch (error) {
      fail(error)
    }
  }

  return { state, open, start, cancel: () => setState({ step: 'idle' }) }
}
