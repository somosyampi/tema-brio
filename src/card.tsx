import { Flags } from '@useyampi/store-components/flags'
import { quickBuySku } from '@useyampi/store-components/lib/cart'
import { brl } from '@useyampi/store-components/lib/format'
import type { CardProduct } from '@useyampi/store-components/lib/types'
import { Price } from '@useyampi/store-components/price'
import { QuickBuy } from '@useyampi/store-components/quick-buy'
import { Rating } from '@useyampi/store-components/rating'
import type { Model } from '@useyampi/storefront-core/model'
import type { CSSProperties } from 'react'
import { EXAMPLE_IMAGE, pixPrice } from './shared'
import Image from './shims/image'
import Link from './shims/link'

const LABELS = { add: 'Adicionar {name} ao carrinho' }

const cardSizes = (columns = 4, mobile = 2) => `(min-width: 1000px) ${Math.round(100 / columns)}vw, (min-width: 700px) 34vw, ${Math.round(100 / mobile)}vw`

type CardProps = { product: CardProduct; model: Model; sizes: string; eager?: boolean; rank?: number }

function Card({ product, model, sizes, eager = false, rank }: CardProps) {
  const global = model.settings
  const style = (global.card_style as string) || 'bold'
  const prices = product.prices.data
  const [photo, back] = product.images.data
  const out = product.blocked_sale === true
  const quick = global.quick_buy !== false && !out ? quickBuySku(product) : null
  const off = prices.has_promotion && prices.price_sale > prices.price ? Math.round(prices.percent_discount) : 0
  const pix = global.card_pix !== false ? pixPrice(prices, model.store) : null
  const parcel = global.card_installments !== false ? prices.installments?.data?.text : undefined
  const href = `/produto/${product.slug}`
  const sticker = out ? (
    <span className="sticker card-sticker" data-out="">
      Esgotado
    </span>
  ) : (
    off >= 1 && global.card_sticker !== 'none' && <span className="sticker card-sticker">{global.card_sticker === 'off' ? `${off}% OFF` : `−${off}%`}</span>
  )
  const price = (
    <div className="card-price">
      <Price prices={prices} />
      {pix !== null && pix < prices.price && (
        <p className="card-pix">
          <strong>{brl(pix)}</strong> no Pix
        </p>
      )}
      {parcel && <p className="card-parcel">{parcel}</p>}
    </div>
  )
  const rating = product.total_approved_reviews ? <Rating value={product.rating} count={product.total_approved_reviews} /> : null

  return (
    <li className="card" data-out={out || undefined}>
      <Link href={href} className="card-link">
        <div className="card-media">
          {photo ? (
            <Image src={photo.url} alt="" fill sizes={sizes} loading={eager ? 'eager' : 'lazy'} fetchPriority={eager ? 'high' : undefined} />
          ) : (
            <img className="example" src={EXAMPLE_IMAGE} alt="" />
          )}
          {/* Fica com display: none até o hover: com loading="lazy", o navegador só a pede quando aparece. */}
          {back && global.card_hover !== false && <Image className="card-back" src={back.url} alt="" fill sizes={sizes} loading="lazy" />}
          <span className="card-badges">
            {sticker}
            <Flags flags={product.flags?.data} />
          </span>
          {rank !== undefined && <span className="card-rank">{String(rank).padStart(2, '0')}</span>}
          {style === 'tag' && price}
        </div>
        <span className="card-name">{product.name}</span>
        {rating}
      </Link>
      {style !== 'tag' && price}
      {quick ? (
        <QuickBuy skuId={quick} name={product.name} labels={LABELS} />
      ) : (
        // O card inteiro já é o link: este repete o destino para o mouse, fora do teclado e do leitor de tela.
        style === 'bold' && (
          <Link href={href} className="card-cta" tabIndex={-1} aria-hidden="true">
            {out ? 'Ver produto' : 'Ver opções'}
          </Link>
        )
      )}
    </li>
  )
}

type GridProps = { products: CardProduct[]; model: Model; layout?: string; columns?: number; mobile?: number; eager?: number; ranked?: boolean }

export function Products({ products, model, layout = 'grid', columns = 4, mobile = 2, eager = 0, ranked = false }: GridProps) {
  const sizes = cardSizes(columns, mobile)
  const rail = layout === 'rail'
  const list = (
    <ul
      className={rail ? 'products rail' : 'products'}
      data-layout={layout}
      data-card={model.settings.card_style || 'bold'}
      style={{ '--cols': columns, '--cols-t': Math.min(columns, 3), '--cols-m': mobile, '--quick-label': JSON.stringify(model.settings.card_button || 'Comprar') } as CSSProperties}
      tabIndex={rail ? 0 : undefined}
      aria-label={rail ? 'Produtos' : undefined}
    >
      {products.map((product, index) => (
        <Card key={product.id} product={product} model={model} sizes={sizes} eager={index < eager} rank={ranked ? index + 1 : undefined} />
      ))}
    </ul>
  )

  return rail ? <div className="rail-frame">{list}</div> : list
}

export function ExampleProducts({ model, count = 4, columns = 4 }: { model: Model; count?: number; columns?: number }) {
  return (
    <ul className="products" data-layout="grid" data-card={model.settings.card_style || 'bold'} style={{ '--cols': columns, '--cols-t': Math.min(columns, 3), '--cols-m': 2 } as CSSProperties}>
      {Array.from({ length: count }, (_, index) => (
        <li key={index} className="card">
          <div className="card-media">
            <img className="example" src={EXAMPLE_IMAGE} alt="" />
          </div>
          <span className="card-name">Nome do produto</span>
          <div className="card-price">
            <p className="price">
              <span>R$ 0,00</span>
            </p>
          </div>
        </li>
      ))}
    </ul>
  )
}
