import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { App } from './app/App'
import { hideSplash } from './app/splash'
import { listenForInstallOffer } from './features/install/installPrompt'
import { startLanguage } from './shared/i18n/language'
import './index.css'

startLanguage()
listenForInstallOffer()

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
hideSplash()
