import type { ComponentProps } from 'react'
import { Icon, type IconName } from './Icon'

type Props = ComponentProps<'button'> & { icon?: IconName }

export function Button({ icon, children, className = '', type = 'button', ...rest }: Props) {
  return (
    <button
      type={type}
      className={`flex min-h-15 w-full items-center justify-center gap-2.5 rounded-full bg-green-600 px-6 text-lg font-semibold text-white shadow-lg shadow-green-900/25 transition-transform active:scale-97 disabled:opacity-60 ${className}`}
      {...rest}
    >
      {icon && <Icon name={icon} />}
      {children}
    </button>
  )
}
