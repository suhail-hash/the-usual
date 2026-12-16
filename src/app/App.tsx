import { createHashRouter, Navigate, RouterProvider } from 'react-router'
import { ClientsScreen } from '../features/clients/ClientsScreen'
import { NewClientScreen } from '../features/clients/NewClientScreen'
import { UpdateBanner } from './UpdateBanner'

// Addresses use # because GitHub Pages cannot send unknown paths back to the app.
const router = createHashRouter([
  { path: '/', element: <ClientsScreen /> },
  { path: '/clients/new', element: <NewClientScreen /> },
  { path: '*', element: <Navigate to="/" replace /> },
])

export function App() {
  return (
    <>
      <RouterProvider router={router} />
      <UpdateBanner />
    </>
  )
}
