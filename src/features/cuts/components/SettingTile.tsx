import type { Area, CutValue } from '../../../shared/db/db'
import { t } from '../../../shared/i18n/t'
import { Icon } from '../../../shared/ui/Icon'
import { describe } from '../cutValues'
import { areaColour } from './areaColour'

export function SettingTile({ area, value, index }: { area: Area; value: CutValue; index: number }) {
  const { text, detail } = describe(value)
  return (
    <li className="rise min-h-23 rounded-[1.25rem] bg-white px-3.5 py-2.5" style={{ animationDelay: `${index * 35}ms` }}>
      <p className="flex items-center gap-2 text-sm font-semibold">
        <span className={`size-2.5 rounded-full ${areaColour[area]}`} />
        {t(`area.${area}`)}
        <Icon name={value.kind === 'length' ? 'scissors' : 'clipper'} className="ms-auto size-5 text-green-600" />
      </p>
      <p dir="auto" className="font-display text-[1.625rem] leading-tight font-bold">{text}</p>
      <p className="text-sm text-muted">{detail}</p>
    </li>
  )
}
