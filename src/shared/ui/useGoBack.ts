import { useNavigate } from 'react-router'

/** Goes one step back, or to the given page when the app was opened right here. */
export function useGoBack(fallback: string) {
  const navigate = useNavigate()
  return () => {
    const step = (window.history.state as { idx?: number } | null)?.idx ?? 0
    if (step > 0) navigate(-1)
    else navigate(fallback, { replace: true })
  }
}
