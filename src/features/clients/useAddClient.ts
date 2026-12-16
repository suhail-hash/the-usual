import { useState } from 'react'
import type { PreparedPhoto } from '../../shared/photos/preparePhoto'
import { addClient } from './clientRepo'

export function useAddClient() {
  const [status, setStatus] = useState<'idle' | 'saving' | 'failed'>('idle')

  /** Returns whether the client was saved. */
  async function save(name: string, photo?: PreparedPhoto) {
    setStatus('saving')
    try {
      await addClient(name, photo)
      // Ask the phone not to clear our data when space runs low. It may say no.
      void navigator.storage?.persist?.()
      return true
    } catch (error) {
      console.error('Could not save the client', error)
      setStatus('failed')
      return false
    }
  }

  return { save, status }
}
