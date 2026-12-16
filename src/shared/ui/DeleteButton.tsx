import { useState } from 'react'
import { Button } from './Button'
import { Sheet } from './Sheet'

interface Props {
  label: string
  title: string
  text: string
  onDelete: () => void
}

/** Asks once before deleting. */
export function DeleteButton({ label, title, text, onDelete }: Props) {
  const [asking, setAsking] = useState(false)
  return (
    <>
      <button type="button" onClick={() => setAsking(true)} className="min-h-12 w-full font-semibold text-coral">
        {label}
      </button>
      <Sheet title={title} open={asking} onClose={() => setAsking(false)}>
        <p className="pb-2 text-lg text-muted">{text}</p>
        <Button tone="danger" onClick={onDelete}>
          {label}
        </Button>
      </Sheet>
    </>
  )
}
