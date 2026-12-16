/** Android can install with one tap, but offers it only once, often before React has started. */
interface InstallPromptEvent extends Event {
  prompt(): Promise<{ outcome: 'accepted' | 'dismissed' }>
}

let offer: InstallPromptEvent | undefined
const listeners = new Set<() => void>()

function setOffer(next: InstallPromptEvent | undefined) {
  offer = next
  for (const listener of listeners) listener()
}

export function listenForInstallOffer() {
  window.addEventListener('beforeinstallprompt', (event) => {
    event.preventDefault() // Our own button shows it at the right moment.
    setOffer(event as InstallPromptEvent)
  })
}

export const getInstallOffer = () => offer

export function onInstallOffer(listener: () => void) {
  listeners.add(listener)
  return () => void listeners.delete(listener)
}

/** Returns whether the person agreed. An offer works only once. */
export async function acceptInstallOffer(): Promise<boolean> {
  const current = offer
  setOffer(undefined)
  return (await current?.prompt())?.outcome === 'accepted'
}
