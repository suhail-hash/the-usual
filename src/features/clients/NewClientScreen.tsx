import { useRef, useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router'
import { t } from '../../shared/i18n/t'
import { BottomBar } from '../../shared/ui/BottomBar'
import { Button } from '../../shared/ui/Button'
import { ErrorMessage } from '../../shared/ui/ErrorMessage'
import { Screen } from '../../shared/ui/Screen'
import { useGoBack } from '../../shared/ui/useGoBack'
import { CutFields } from '../cuts/components/CutFields'
import { markSaved } from '../cuts/justSaved'
import { useCutDraft } from '../cuts/useCutDraft'
import { NameField } from './components/NameField'
import { useClientActions } from './useClientActions'

/** Name, photos and cut on one page with one save. Only the name is needed. */
export function NewClientScreen() {
  const [params] = useSearchParams()
  const navigate = useNavigate()
  const goBack = useGoBack('/')
  const [name, setName] = useState(params.get('name') ?? '')
  const [nameMissing, setNameMissing] = useState(false)
  const nameInput = useRef<HTMLInputElement>(null)
  const form = useCutDraft(() => ({ date: Date.now(), settings: {}, note: '', photos: {}, isUsual: true }))
  const { add, saving, problem } = useClientActions()

  async function handleSave() {
    if (!name.trim()) {
      setNameMissing(true)
      nameInput.current?.focus()
      return
    }
    const saved = await add(name, form.draft)
    if (!saved) return
    markSaved(saved.result.id)
    navigate(`/clients/${saved.result.id}`, { replace: true })
  }

  return (
    <Screen title={t('newClient.title')} icon="close" onBack={goBack}>
      <div className="grid gap-5 pb-28">
        <NameField
          value={name}
          missing={nameMissing}
          inputRef={nameInput}
          onChange={(value) => {
            setName(value)
            setNameMissing(false)
          }}
        />
        <CutFields form={form} isFirst />
      </div>

      <BottomBar>
        <ErrorMessage>{problem ? t('newClient.failed', { reason: problem }) : form.photoFailed ? t('photo.failed') : undefined}</ErrorMessage>
        <Button icon="check" onClick={handleSave} disabled={form.preparing || saving}>
          {form.preparing ? t('photo.preparing') : saving ? t('newClient.saving') : t('newClient.save')}
        </Button>
      </BottomBar>
    </Screen>
  )
}
