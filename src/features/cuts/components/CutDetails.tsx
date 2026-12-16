import { AREAS, type Cut } from '../../../shared/db/db'
import { t } from '../../../shared/i18n/t'
import { Icon } from '../../../shared/ui/Icon'
import { SettingTile } from './SettingTile'

/** Settings and note of one cut, large enough to read while cutting. */
export function CutDetails({ cut }: { cut: Cut }) {
  const areas = AREAS.filter((area) => cut.settings[area])
  return (
    <>
      {areas.length === 0 && !cut.note && <p className="text-muted">{t('usual.noSettings')}</p>}
      <ul className="grid grid-cols-2 gap-2">
        {areas.map((area, index) => (
          <SettingTile key={area} area={area} value={cut.settings[area]!} index={index} />
        ))}
        {cut.note && (
          <li
            className={`rise min-h-23 rounded-[1.25rem] bg-coral-soft px-3.5 py-2.5 ${areas.length % 2 === 0 ? 'col-span-2' : ''}`}
            style={{ animationDelay: `${areas.length * 35}ms` }}
          >
            <p className="flex items-center justify-between text-sm font-semibold text-coral">
              {t('usual.watchOut')}
              <Icon name="note" className="size-5" />
            </p>
            <p dir="auto" className="mt-1 leading-snug wrap-anywhere">{cut.note}</p>
          </li>
        )}
      </ul>
    </>
  )
}
