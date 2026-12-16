interface Props<T extends string> {
  label: string
  options: { value: T; label: string }[]
  value: T
  onChange: (value: T) => void
}

/** A row of options where one is always picked. */
export function Choice<T extends string>({ label, options, value, onChange }: Props<T>) {
  return (
    <div role="group" aria-label={label} className="flex gap-1 rounded-full bg-green-100 p-1">
      {options.map((option) => (
        <button
          key={option.value}
          type="button"
          aria-pressed={option.value === value}
          onClick={() => onChange(option.value)}
          className="min-h-11 flex-1 rounded-full font-semibold text-green-800 transition-colors aria-pressed:bg-green-600 aria-pressed:text-white"
        >
          {option.label}
        </button>
      ))}
    </div>
  )
}
