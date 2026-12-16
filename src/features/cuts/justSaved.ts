import { useEffect, useState } from 'react'

let savedClientId: string | undefined

/** Call this after saving a visit, right before going to the client's page. */
export function markSaved(clientId: string) {
  savedClientId = clientId
}

/** True on the client's page right after saving, until the person leaves that page. */
export function useJustSaved(clientId: string) {
  const [justSaved] = useState(() => savedClientId === clientId)
  useEffect(() => {
    savedClientId = undefined
  }, [])
  return justSaved
}
