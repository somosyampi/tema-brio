import { Questions } from '@useyampi/store-components/questions'
import { Reviews } from '@useyampi/store-components/reviews'
import { Block, Hint, type Props } from '../../src/shared'

export default function ProductFeedback({ settings, model, preview }: Props) {
  if (model.page !== 'product') return null
  const { rated, questions } = model.product
  const reviews = rated && rated.ratings.total > 0
  const asked = questions.length > 0
  if (!reviews && !asked) return preview && <Hint>Este produto ainda não tem avaliações nem dúvidas. A seção aparece quando ele tiver.</Hint>

  return (
    <Block settings={settings} name="feedback">
      <div className="wrap">
        {reviews && <Reviews {...rated} visible={settings.visible ?? 6} labels={{ title: settings.title || 'Avaliações', more: 'Ver mais avaliações' }} />}
        {asked && <Questions questions={questions} labels={{ title: 'Dúvidas de quem comprou' }} />}
      </div>
    </Block>
  )
}
