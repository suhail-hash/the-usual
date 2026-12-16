import { useSyncExternalStore } from 'react'
import { addSamples, removeSamples } from '../samples/sampleRepo'

let running = false
const listeners = new Set<() => void>()

function setRunning(next: boolean) {
  running = next
  for (const listener of listeners) listener()
}

function subscribe(listener: () => void) {
  listeners.add(listener)
  return () => void listeners.delete(listener)
}

export function useTourRunning() {
  return useSyncExternalStore(subscribe, () => running)
}

/** The tour practises on made-up clients, so real ones are never touched. */
export async function startTour() {
  await removeSamples()
  await addSamples()
  setRunning(true)
}

export async function endTour() {
  setRunning(false)
  await removeSamples()
}
