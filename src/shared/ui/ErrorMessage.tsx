export function ErrorMessage({ children }: { children?: string }) {
  if (!children) return null
  return (
    <p role="alert" className="rounded-2xl bg-coral-soft p-4 text-coral">
      {children}
    </p>
  )
}
