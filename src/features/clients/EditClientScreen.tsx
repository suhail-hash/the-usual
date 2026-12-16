import { Navigate, useNavigate, useParams } from 'react-router'
import type { PreparedPhoto } from '../../shared/photos/preparePhoto'
import { t } from '../../shared/i18n/t'
import { DeleteButton } from '../../shared/ui/DeleteButton'
import { Screen } from '../../shared/ui/Screen'
import { useGoBack } from '../../shared/ui/useGoBack'
import { ClientForm } from './components/ClientForm'
import { useClient } from './useClient'
import { useClientActions } from './useClientActions'

export function EditClientScreen() {
  const { clientId = '' } = useParams()
  const summary = useClient(clientId)
  const navigate = useNavigate()
  const goBack = useGoBack(`/clients/${clientId}`)
  const { update, remove, saving, problem } = useClientActions()

  if (summary === null) return <Navigate to="/" replace />
  if (!summary) return null
  const { client, facePhotoId } = summary

  async function handleSave(name: string, photo?: PreparedPhoto) {
    if (await update(client, name, photo)) goBack()
  }

  return (
    <Screen title={t('editClient.title')} icon="close" onBack={goBack}>
      <ClientForm
        startName={client.name}
        savedPhotoId={facePhotoId}
        saveLabel={t('editClient.save')}
        saving={saving}
        problem={problem}
        onSave={handleSave}
      />
      <div className="mt-3">
        <DeleteButton
          label={t('editClient.delete')}
          title={t('editClient.delete.title', { name: client.name })}
          text={t('editClient.delete.text')}
          onDelete={async () => {
            if (await remove(clientId)) navigate('/', { replace: true })
          }}
        />
      </div>
    </Screen>
  )
}
