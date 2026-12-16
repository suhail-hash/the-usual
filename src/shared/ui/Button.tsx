import type { ComponentProps } from 'react'
import { Icon, type IconName } from './Icon'

type Props = ComponentProps<'button'> & { icon?: IconName; tone?: 'primary' | 'danger' }

export function Button({ icon, children, className = '', type = 'button', tone = 'primary', ...rest }: Props) {
  return (
    <button
      type={type}
      className={`flex min-h-15 w-full items-center justify-center gap-2.5 rounded-full px-6 text-lg font-semibold text-white shadow-lg shadow-green-900/25 transition-transform active:scale-97 disabled:opacity-60 ${tone === 'danger' ? 'bg-coral' : 'bg-green-600'} ${className}`}
      {...rest}
    >
      {icon && <Icon name={icon} />}
      {children}
    </button>
  )
}
