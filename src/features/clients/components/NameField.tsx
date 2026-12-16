import type { Ref } from 'react'
import { t } from '../../../shared/i18n/t'

interface Props {
  value: string
  missing: boolean
  inputRef: Ref<HTMLInputElement>
  onChange: (name: string) => void
}

export function NameField({ value, missing, inputRef, onChange }: Props) {
  return (
    <div>
      <label htmlFor="client-name" className="mb-2 block font-semibold">
        {t('newClient.name')}
      </label>
      <input
        ref={inputRef}
        id="client-name"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        aria-invalid={missing}
        aria-describedby={missing ? 'name-missing' : undefined}
        autoComplete="off"
        autoCapitalize="words"
        enterKeyHint="done"
        dir="auto"
        className="h-15 w-full rounded-2xl border-2 border-line bg-white px-4.5 text-lg focus:border-green-600 aria-invalid:border-coral"
      />
      {missing && (
        <p id="name-missing" className="mt-2 text-coral">
          {t('newClient.name.missing')}
        </p>
      )}
    </div>
  )
}
