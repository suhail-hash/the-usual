import { useState } from 'react'
import { createHashRouter, Navigate, Outlet, RouterProvider, ScrollRestoration } from 'react-router'
import { ClientsScreen } from '../features/clients/ClientsScreen'
import { EditClientScreen } from '../features/clients/EditClientScreen'
import { NewClientScreen } from '../features/clients/NewClientScreen'
import { CutFormScreen } from '../features/cuts/CutFormScreen'
import { PastCutScreen } from '../features/cuts/PastCutScreen'
import { PastCutsScreen } from '../features/cuts/PastCutsScreen'
import { UsualScreen } from '../features/cuts/UsualScreen'
import { InstallScreen } from '../features/install/InstallScreen'
import { SettingsScreen } from '../features/settings/SettingsScreen'
import { finishWelcome, skipInstall, whereToStart } from '../features/welcome/firstStart'
import { TourOverlay } from '../features/welcome/TourOverlay'
import { WelcomeScreen } from '../features/welcome/WelcomeScreen'
import { useLanguage } from '../shared/i18n/useLanguage'
import { UpdateBanner } from './UpdateBanner'

// Addresses use # because GitHub Pages cannot send unknown paths back to the app.
const router = createHashRouter([
  {
    element: (
      <>
        <Outlet />
        <ScrollRestoration />
        <TourOverlay />
      </>
    ),
    children: [
      { path: '/', element: <ClientsScreen /> },
      { path: '/clients/new', element: <NewClientScreen /> },
      { path: '/clients/:clientId', element: <UsualScreen /> },
      { path: '/clients/:clientId/edit', element: <EditClientScreen /> },
      { path: '/clients/:clientId/cuts', element: <PastCutsScreen /> },
      { path: '/clients/:clientId/cuts/new', element: <CutFormScreen /> },
      { path: '/clients/:clientId/cuts/:cutId', element: <PastCutScreen /> },
      { path: '/clients/:clientId/cuts/:cutId/edit', element: <CutFormScreen /> },
      { path: '/settings', element: <SettingsScreen /> },
      { path: '*', element: <Navigate to="/" replace /> },
    ],
  },
])

export function App() {
  const language = useLanguage()
  const [start, setStart] = useState(whereToStart)
  return (
    <>
      {start === 'install' && <InstallScreen onSkip={() => setStart(skipInstall())} />}
      {start === 'welcome' && <WelcomeScreen onDone={() => setStart(finishWelcome())} />}
      {/* A new key builds every screen again, so all texts change at once. */}
      {start === 'app' && <RouterProvider key={language} router={router} />}
      <UpdateBanner />
    </>
  )
}
