import { Navigate, useNavigate, useParams } from 'react-router'
import { SIDES } from '../../shared/db/db'
import { formatDate } from '../../shared/i18n/formatDate'
import { t } from '../../shared/i18n/t'
import { BottomBar } from '../../shared/ui/BottomBar'
import { Button } from '../../shared/ui/Button'
import { Icon } from '../../shared/ui/Icon'
import { Screen } from '../../shared/ui/Screen'
import { useGoBack } from '../../shared/ui/useGoBack'
import { CutDetails } from './components/CutDetails'
import { PhotoCards } from './components/PhotoCards'
import type { SidePhoto } from './cutRules'
import { useClientCuts } from './useClientCuts'

/** One old cut to look at. Changing it is a separate step, so nothing is edited by accident. */
export function PastCutScreen() {
  const { clientId = '', cutId } = useParams()
  const data = useClientCuts(clientId)
  const navigate = useNavigate()
  const goBack = useGoBack(`/clients/${clientId}/cuts`)

  if (data === null) return <Navigate to="/" replace />
  if (!data) return null
  const cut = data.cuts.find((one) => one.id === cutId)
  if (!cut) return <Navigate to={`/clients/${clientId}/cuts`} replace />

  const photos = Object.fromEntries(
    SIDES.flatMap((side) => {
      const photoId = cut.photoIds[side]
      return photoId ? [[side, { photoId } satisfies SidePhoto]] : []
    }),
  )

  return (
    <Screen title={formatDate(cut.date)} onBack={goBack}>
      <div className="grid gap-5 pb-28">
        <PhotoCards name={data.client.name} photos={photos} />
        {cut.id === data.usual?.id && (
          <p className="flex items-center gap-2 font-semibold text-green-600">
            <Icon name="check" />
            {t('cut.isUsual', { name: data.client.name })}
          </p>
        )}
        <section>
          <CutDetails cut={cut} />
        </section>
      </div>
      <BottomBar>
        <Button icon="edit" onClick={() => navigate(`/clients/${clientId}/cuts/${cut.id}/edit`)}>
          {t('cut.edit')}
        </Button>
      </BottomBar>
    </Screen>
  )
}
