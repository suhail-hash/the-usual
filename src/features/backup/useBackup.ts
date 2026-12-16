import { useState } from 'react'
import { createBackup } from './backupRepo'
import { handOverFile } from './handOverFile'
import { getLastBackup, rememberBackup } from './lastBackup'

type State =
  | { step: 'idle' | 'preparing' | 'saved' | 'failed' }
  | { step: 'ready'; file: File }

/**
 * Two steps on purpose: phones only open the share menu right after a tap,
 * so the file has to be finished before that tap.
 */
export function useBackup() {
  const [state, setState] = useState<State>({ step: 'idle' })
  const [lastBackupAt, setLastBackupAt] = useState(getLastBackup)

  async function prepare() {
    setState({ step: 'preparing' })
    try {
      const name = `the-usual-${new Date().toISOString().slice(0, 10)}.theusual`
      const file = new File([await createBackup()], name, { type: 'application/octet-stream' })
      setState({ step: 'ready', file })
    } catch (error) {
      console.error('Could not make the backup', error)
      setState({ step: 'failed' })
    }
  }

  async function handOver(file: File) {
    try {
      if (!(await handOverFile(file))) return
      rememberBackup()
      setLastBackupAt(getLastBackup())
      setState({ step: 'saved' })
    } catch (error) {
      console.error('Could not hand over the backup', error)
      setState({ step: 'failed' })
    }
  }

  return { state, lastBackupAt, prepare, handOver, cancel: () => setState({ step: 'idle' }) }
}
