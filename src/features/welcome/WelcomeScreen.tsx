import { t } from '../../shared/i18n/t'
import { Button } from '../../shared/ui/Button'
import { ErrorMessage } from '../../shared/ui/ErrorMessage'
import { LanguageChoice } from '../../shared/ui/LanguageChoice'
import back from '../samples/photos/back.jpg'
import front from '../samples/photos/front.jpg'
import left from '../samples/photos/left.jpg'
import right from '../samples/photos/right.jpg'
import { useStartTour } from './useStartTour'

/** The first page after installing. */
export function WelcomeScreen({ onDone }: { onDone: () => void }) {
  const { start, starting, problem } = useStartTour()
  return (
    <main className="appear mx-auto flex min-h-dvh max-w-md flex-col gap-5 px-5 pt-[calc(1rem+env(safe-area-inset-top))] pb-[calc(1rem+env(safe-area-inset-bottom))]">
      <LanguageChoice />
      <div className="flex flex-1 flex-col justify-center gap-6">
        <div className="mx-auto grid h-72 w-full max-w-80 grid-cols-2 grid-rows-2 gap-2">
          {[front, left, back, right].map((photo, index) => (
            <img
              key={photo}
              src={photo}
              alt=""
              className="rise size-full min-h-0 rounded-[1.375rem] object-cover"
              style={{ animationDelay: `${index * 90}ms` }}
            />
          ))}
        </div>
        <div className="grid gap-2 text-center">
          <h1 className="text-[2rem] leading-tight">{t('welcome.title')}</h1>
          <p className="text-lg text-balance text-muted">{t('welcome.text')}</p>
        </div>
      </div>
      <ErrorMessage>{problem}</ErrorMessage>
      <div className="grid gap-1">
        <Button
          disabled={starting}
          onClick={async () => {
            if (await start()) onDone()
          }}
        >
          {t('welcome.tour')}
        </Button>
        <button type="button" onClick={onDone} className="min-h-12 font-semibold text-green-600">
          {t('guide.skip')}
        </button>
      </div>
    </main>
  )
}
