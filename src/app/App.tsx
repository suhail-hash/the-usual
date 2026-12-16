import { createHashRouter, RouterProvider } from 'react-router'
import { ClientsScreen } from '../features/clients/ClientsScreen'
import { UpdateBanner } from './UpdateBanner'

// Addresses use # because GitHub Pages cannot send unknown paths back to the app.
const router = createHashRouter([{ path: '*', element: <ClientsScreen /> }])

export function App() {
  return (
    <>
      <RouterProvider router={router} />
      <UpdateBanner />
    </>
  )
}
