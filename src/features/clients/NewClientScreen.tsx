import { useNavigate, useSearchParams } from 'react-router'
import { t } from '../../shared/i18n/t'
import type { PreparedPhoto } from '../../shared/photos/preparePhoto'
import { Screen } from '../../shared/ui/Screen'
import { useGoBack } from '../../shared/ui/useGoBack'
import { ClientForm } from './components/ClientForm'
import { useClientActions } from './useClientActions'

export function NewClientScreen() {
  const [params] = useSearchParams()
  const navigate = useNavigate()
  const goBack = useGoBack('/')
  const { add, saving, problem } = useClientActions()

  async function handleSave(name: string, photo?: PreparedPhoto) {
    const saved = await add(name, photo)
    if (saved) navigate(`/clients/${saved.result.id}`, { replace: true })
  }

  return (
    <Screen title={t('newClient.title')} icon="close" onBack={goBack}>
      <ClientForm
        startName={params.get('name') ?? ''}
        saveLabel={t('newClient.save')}
        saving={saving}
        problem={problem}
        onSave={handleSave}
      />
    </Screen>
  )
}
