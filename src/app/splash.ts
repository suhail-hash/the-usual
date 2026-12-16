/** The splash stays this long, counted from when the page opened, so the animation can finish. */
const SPLASH_MS = 800

export function hideSplash() {
  const splash = document.getElementById('splash')
  if (!splash) return
  const remaining = Math.max(0, SPLASH_MS - performance.now())
  setTimeout(() => {
    splash.classList.add('leaving')
    setTimeout(() => splash.remove(), 250)
  }, remaining)
}
