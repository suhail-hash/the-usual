import { createHashRouter, Navigate, Outlet, RouterProvider, ScrollRestoration } from 'react-router'
import { ClientsScreen } from '../features/clients/ClientsScreen'
import { EditClientScreen } from '../features/clients/EditClientScreen'
import { NewClientScreen } from '../features/clients/NewClientScreen'
import { CutFormScreen } from '../features/cuts/CutFormScreen'
import { PastCutsScreen } from '../features/cuts/PastCutsScreen'
import { UsualScreen } from '../features/cuts/UsualScreen'
import { SettingsScreen } from '../features/settings/SettingsScreen'
import { UpdateBanner } from './UpdateBanner'

// Addresses use # because GitHub Pages cannot send unknown paths back to the app.
const router = createHashRouter([
  {
    element: (
      <>
        <Outlet />
        <ScrollRestoration />
      </>
    ),
    children: [
      { path: '/', element: <ClientsScreen /> },
      { path: '/clients/new', element: <NewClientScreen /> },
      { path: '/clients/:clientId', element: <UsualScreen /> },
      { path: '/clients/:clientId/edit', element: <EditClientScreen /> },
      { path: '/clients/:clientId/cuts', element: <PastCutsScreen /> },
      { path: '/clients/:clientId/cuts/new', element: <CutFormScreen /> },
      { path: '/clients/:clientId/cuts/:cutId', element: <CutFormScreen /> },
      { path: '/settings', element: <SettingsScreen /> },
      { path: '*', element: <Navigate to="/" replace /> },
    ],
  },
])

export function App() {
  return (
    <>
      <RouterProvider router={router} />
      <UpdateBanner />
    </>
  )
}
