export type Platform = 'ios' | 'android' | 'computer'

export function getPlatform({ userAgent, maxTouchPoints } = navigator): Platform {
  if (/android/i.test(userAgent)) return 'android'
  // iPads call themselves Macs, but Macs have no touch screen.
  if (/iphone|ipad|ipod/i.test(userAgent) || (/macintosh/i.test(userAgent) && maxTouchPoints > 1)) return 'ios'
  return 'computer'
}

/** True when opened from the icon on the home screen. */
export function isInstalled(): boolean {
  return matchMedia('(display-mode: standalone)').matches || ('standalone' in navigator && navigator.standalone === true)
}
