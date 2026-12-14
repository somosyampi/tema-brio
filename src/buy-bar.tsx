import { brl } from '@useyampi/store-components/lib/format'
import { Price } from '@useyampi/store-components/price'
import { Rating } from '@useyampi/store-components/rating'
import type { ProductPage, Store } from '@useyampi/storefront-core/model'
import { BUY_ANCHOR, Icon, pixPrice } from './shared'
import Image from './shims/image'

type Props = { product: ProductPage; store: Store; label: string; image?: boolean; rating?: boolean; place?: string }

export function BuyBar({ product, store, label, image = true, rating = true, place = 'bottom' }: Props) {
  const pix = pixPrice(product.prices, store)
  const photo = product.images[0]

  return (
    <aside className="buy-bar" data-place={place} aria-label="Compra rápida">
      <div className="buy-bar-inner wrap">
        {image && photo && (
          <span className="buy-bar-media">
            <Image src={photo.url} alt="" width={56} height={56} />
          </span>
        )}
        <p className="buy-bar-name">
          <strong>{product.name}</strong>
          {rating && product.rated?.ratings.total ? <Rating value={product.rated.ratings.average_rating} count={product.rated.ratings.total} /> : null}
        </p>
        <div className="buy-bar-price">
          <Price prices={product.prices} />
          {pix !== null && pix < product.prices.price && (
            <p className="buy-bar-pix">
              <strong>{brl(pix)}</strong> no Pix
            </p>
          )}
        </div>
        <a className="button" href={BUY_ANCHOR}>
          {label}
          <Icon name="arrow-right" />
        </a>
      </div>
    </aside>
  )
}
