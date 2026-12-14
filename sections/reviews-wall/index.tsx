import { Rating } from '@useyampi/store-components/rating'
import type { ImageValue, ReviewValue } from '@useyampi/storefront-core/model'
import type { CSSProperties } from 'react'
import { Block, Intro, type Props, type Settings } from '../../src/shared'
import Image from '../../src/shims/image'
import Link from '../../src/shims/link'

type Quote = { rating: number; message: string; name: string; detail: string | null; product: { name: string; slug: string } | null; photo: string | null }

const EXAMPLES: Quote[] = [1, 2, 3, 4, 5, 6].map((index) => ({
  rating: 5,
  message: index % 2 ? 'O depoimento de quem comprou aparece aqui, com a nota que deu ao produto.' : 'Escolha avaliações da loja ou escreva depoimentos que chegaram por outros canais.',
  name: 'Nome do cliente',
  detail: 'Cidade',
  product: null,
  photo: null,
}))

export default function ReviewsWall({ settings, preview }: Props) {
  const reviews = (settings.reviews as ReviewValue[]).map(
    (review): Quote => ({ rating: review.rating, message: review.message, name: review.name, detail: null, product: review.product, photo: review.photos?.data[0]?.url ?? null }),
  )
  const written = (settings.items as Settings[])
    .filter((item) => item.quote)
    .map((item): Quote => ({ rating: Number(item.rating) || 0, message: item.quote, name: item.name || '', detail: item.detail || null, product: null, photo: (item.image as ImageValue | null)?.url ?? null }))
  const quotes = [...reviews, ...written]
  const shown = quotes.length || !preview ? quotes : EXAMPLES
  if (!shown.length) return null
  const layout = (settings.layout as string) || 'masonry'
  const rail = layout === 'rail'

  return (
    <Block settings={settings} name="reviews-wall">
      <div className="wrap">
        <Intro settings={settings} center={layout !== 'spotlight'} />
        <div className="rail-frame">
          <ul
            className={rail ? 'rv-list rail' : 'rv-list'}
            data-layout={layout}
            style={{ '--cols': Math.min(Number(settings.columns) || 3, shown.length) } as CSSProperties}
            tabIndex={rail ? 0 : undefined}
            aria-label={rail ? 'Avaliações' : undefined}
          >
            {shown.map((quote, index) => (
              <li key={index} className="rv-card">
                {quote.photo && (
                  <span className="rv-photo">
                    <Image src={quote.photo} alt={`Foto enviada por ${quote.name}`} fill sizes="(min-width: 900px) 30vw, 80vw" />
                  </span>
                )}
                {quote.rating > 0 && <Rating value={quote.rating} />}
                <blockquote>{quote.message}</blockquote>
                <p className="rv-by">
                  <span className="rv-avatar" aria-hidden="true">
                    {quote.name.slice(0, 1)}
                  </span>
                  <span>
                    <strong>{quote.name}</strong>
                    {quote.detail && <span>{quote.detail}</span>}
                    {settings.show_product !== false && quote.product && <Link href={`/produto/${quote.product.slug}`}>{quote.product.name}</Link>}
                  </span>
                </p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Block>
  )
}
