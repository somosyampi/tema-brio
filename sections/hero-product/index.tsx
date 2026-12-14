import { brl } from '@useyampi/store-components/lib/format'
import type { CardProduct, Prices } from '@useyampi/store-components/lib/types'
import { Price } from '@useyampi/store-components/price'
import { Rating } from '@useyampi/store-components/rating'
import type { ImageValue, ProductPage } from '@useyampi/storefront-core/model'
import { Stage } from '../../src/art'
import { Actions, BUY_ANCHOR, Checks, isFirst, lines, ownColors, pixPrice, type Props } from '../../src/shared'
import Image from '../../src/shims/image'

type Hero = { name: string; slug: string; photo?: string; prices: Prices; rating: number; count: number }

const fromCard = (product: CardProduct): Hero => ({
  name: product.name,
  slug: product.slug,
  photo: product.images.data[0]?.url,
  prices: product.prices.data,
  rating: Number(product.rating) || 0,
  count: product.total_approved_reviews ?? 0,
})

const fromPage = (product: ProductPage): Hero => ({
  name: product.name,
  slug: product.slug,
  photo: product.images[0]?.url,
  prices: product.prices,
  rating: Number(product.rated?.ratings.average_rating) || 0,
  count: product.rated?.ratings.total ?? 0,
})

export default function HeroProduct({ id, settings, store, model }: Props) {
  const product = model.page === 'landing' ? fromPage(model.product) : settings.product ? fromCard(settings.product as CardProduct) : null
  const layout = (settings.layout as string) || 'split'
  const custom = settings.image as ImageValue | null
  const photo = custom?.url ?? product?.photo
  const priority = isFirst(model, id)
  const prices = product?.prices
  const off = prices?.has_promotion && prices.price_sale > prices.price ? Math.round(prices.percent_discount) : 0
  const sticker = settings.sticker || (off >= 1 ? `−${off}%` : '')
  const pix = prices && settings.show_pix !== false ? pixPrice(prices, store) : null
  const parcel = settings.show_installments !== false ? prices?.installments?.data?.text : undefined
  const first = store.categories[0]
  const fallback = model.page === 'landing' ? BUY_ANCHOR : product ? `/produto/${product.slug}` : first ? `/categoria/${first.slug}` : '/'
  const title = settings.title || product?.name || 'O produto que faltava na sua rotina'

  const price = prices && settings.show_price !== false && (
    <div className="hp-price">
      <Price prices={prices} />
      {pix !== null && pix < prices.price && (
        <p className="hp-pix">
          <strong>{brl(pix)}</strong> no Pix
        </p>
      )}
      {parcel && <p className="hp-parcel">ou {parcel}</p>}
    </div>
  )
  const rating = product && settings.show_rating !== false && product.count > 0 && (
    <p className="hp-rating">
      <Rating value={product.rating} count={product.count} />
    </p>
  )
  const media = (
    <div className="hp-media" data-art={photo ? undefined : ''}>
      {photo ? (
        <Image src={photo} alt={custom?.alt || product?.name || ''} fill sizes={layout === 'stage' ? '(min-width: 900px) 46vw, 90vw' : '(min-width: 900px) 50vw, 100vw'} loading={priority ? 'eager' : 'lazy'} fetchPriority={priority ? 'high' : undefined} />
      ) : (
        <Stage />
      )}
      {sticker && <span className="sticker hp-sticker">{sticker}</span>}
      {layout === 'stage' && price}
    </div>
  )
  const actions = <Actions settings={settings} store={store} fallback={fallback} />
  const benefits = <Checks items={lines(settings.benefits)} />

  return (
    <section
      className="block hero-product"
      data-layout={layout}
      data-flip={settings.flip || undefined}
      data-scheme={settings.scheme || 'bg'}
      data-pad={settings.padding || 'm'}
      style={ownColors(settings)}
    >
      <div className="hp-grid wrap">
        <div className="hp-copy">
          {settings.eyebrow && <p className="kicker">{settings.eyebrow}</p>}
          <h2 className="hp-title">{title}</h2>
          {rating}
          {settings.text && <p className="lede">{settings.text}</p>}
          {layout !== 'stage' && benefits}
          {layout !== 'stage' && price}
          {layout !== 'stage' && actions}
        </div>
        {media}
        {layout === 'stage' && (
          <div className="hp-foot">
            {benefits}
            {actions}
          </div>
        )}
      </div>
    </section>
  )
}
