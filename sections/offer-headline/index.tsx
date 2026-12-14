import { brl } from '@useyampi/store-components/lib/format'
import type { CardProduct, Prices } from '@useyampi/store-components/lib/types'
import { LandingCountdown } from '@useyampi/store-components/landing-countdown'
import { Price } from '@useyampi/store-components/price'
import { Rating } from '@useyampi/store-components/rating'
import { BUY_ANCHOR, Hint, Icon, pageProduct, pixPrice, route, type Props } from '../../src/shared'
import Link from '../../src/shims/link'

type Offer = { name: string; slug: string; prices: Prices; rating: number; count: number }

export default function OfferHeadline({ settings, store, model, preview }: Props) {
  const page = pageProduct(model)
  const card = settings.product as CardProduct | null
  const product: Offer | null = page
    ? { name: page.name, slug: page.slug, prices: page.prices, rating: Number(page.rated?.ratings.average_rating) || 0, count: page.rated?.ratings.total ?? 0 }
    : card
      ? { name: card.name, slug: card.slug, prices: card.prices.data, rating: Number(card.rating) || 0, count: card.total_approved_reviews ?? 0 }
      : null
  const title = settings.title || product?.name
  if (!title) return preview && <Hint>Escolha um produto ou escreva um título nos campos da seção.</Hint>

  const prices = product?.prices
  const saving = prices?.has_promotion && prices.price_sale > prices.price ? prices.price_sale - prices.price : 0
  const pix = prices ? pixPrice(prices, store) : null
  const parcel = prices?.installments?.data?.text
  const href = settings.cta_link ? route(settings.cta_link, store) : page ? BUY_ANCHOR : product ? `/produto/${product.slug}` : '/'
  const button = settings.cta_label && (
    <>
      {settings.cta_label}
      <Icon name="arrow-right" />
    </>
  )

  return (
    <section className="block offer-headline" data-layout={settings.layout} data-scheme={settings.scheme || 'bg'} data-pad={settings.padding || 'm'}>
      <div className="oh-inner wrap">
        <div className="oh-copy">
          {settings.sticker && <p className="sticker oh-sticker">{settings.sticker}</p>}
          <h2 className="oh-title">{title}</h2>
          {settings.text && <p className="lede">{settings.text}</p>}
          {settings.show_rating !== false && product && product.count > 0 && (
            <p className="oh-rating">
              <Rating value={product.rating} count={product.count} />
            </p>
          )}
        </div>
        <div className="oh-offer">
          {prices && settings.show_price !== false && (
            <div className="oh-price">
              <Price prices={prices} />
              {saving > 0 && (
                <p className="oh-save">
                  Você economiza <strong>{brl(saving)}</strong> <span className="tag">−{Math.round(prices.percent_discount)}%</span>
                </p>
              )}
              {pix !== null && pix < prices.price && (
                <p className="oh-pix">
                  <Icon name="pix" />
                  <span>
                    <strong>{brl(pix)}</strong> no Pix
                  </span>
                </p>
              )}
              {parcel && <p className="oh-parcel">ou {parcel}</p>}
            </div>
          )}
          {settings.countdown !== 'off' && <LandingCountdown settings={{ mode: settings.countdown, ends_at: settings.ends_at, title: settings.countdown_title }} />}
          {button &&
            (href.startsWith('#') ? (
              <a className="button button-big" href={href}>
                {button}
              </a>
            ) : (
              <Link className="button button-big" href={href}>
                {button}
              </Link>
            ))}
        </div>
      </div>
    </section>
  )
}
