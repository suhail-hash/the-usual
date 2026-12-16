import { getPlatform, isInstalled } from '../install/platform'

const WELCOME_SEEN = 'welcome-seen'
const INSTALL_SKIPPED = 'install-skipped'

export type Start = 'install' | 'welcome' | 'app'

/** Where to begin. Phones install first, because the installed app keeps its own client list. */
export function whereToStart(): Start {
  const onPhone = getPlatform() !== 'computer'
  if (onPhone && !isInstalled() && !sessionStorage.getItem(INSTALL_SKIPPED)) return 'install'
  return afterInstall()
}

export function skipInstall(): Start {
  sessionStorage.setItem(INSTALL_SKIPPED, 'yes')
  return afterInstall()
}

export function finishWelcome(): Start {
  localStorage.setItem(WELCOME_SEEN, 'yes')
  return 'app'
}

function afterInstall(): Start {
  return localStorage.getItem(WELCOME_SEEN) ? 'app' : 'welcome'
}
