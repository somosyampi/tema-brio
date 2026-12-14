import { Accordion } from '@useyampi/store-components/accordion'
import { Crumbs } from '@useyampi/store-components/crumbs'
import { JsonLd } from '@useyampi/store-components/json-ld'
import { KitOffer } from '@useyampi/store-components/kit'
import { brl, plain } from '@useyampi/store-components/lib/format'
import { productSchema } from '@useyampi/store-components/lib/schema'
import { Payments } from '@useyampi/store-components/payments'
import { ProductView } from '@useyampi/store-components/product-view'
import { Prose } from '@useyampi/store-components/prose'
import { Specs } from '@useyampi/store-components/specs'
import { SpendTiers } from '@useyampi/store-components/spend-tiers'
import { Video } from '@useyampi/store-components/video'
import type { ProductPage, Store } from '@useyampi/storefront-core/model'
import { Fragment, type CSSProperties, type ReactNode } from 'react'
import { QtyOne } from '../../src/qty'
import { Checks, Icon, lines, Rich, type Props, type Settings } from '../../src/shared'
import Image from '../../src/shims/image'

export const PHOTO_SIZES = '(min-width: 900px) 50vw, 100vw'
const STRIP_SIZES = '(min-width: 900px) 40vw, 86vw'
export const THUMB = { width: 80, height: 80 }

const cashbackText = (text: string) => text.replaceAll('{percentual}', '{percent}%').replaceAll('{valor}', '{value}').replaceAll('{minimo}', '{min}')

export const bulletsOf = (html: string | null, max = 4) =>
  [...(html ?? '').matchAll(/<li\b[^>]*>([\s\S]*?)<\/li>/gi)]
    .map((match) => plain(match[1]))
    .filter((item) => item && item.length <= 90)
    .slice(0, max)

export const unitNote = (product: ProductPage) => (product.skus.every((sku) => sku.prices.data.price === product.prices.price) ? brl(product.prices.price) : undefined)

// Selo vazio fica sem a variável: o content cai no none e não sobra uma pílula vazia.
export const badges = (first: string, last: string) => ({ ...(first && { '--badge-first': JSON.stringify(first) }), ...(last && { '--badge-last': JSON.stringify(last) }) }) as CSSProperties

export const discount = (product: ProductPage, text?: string) => {
  const off = product.prices.has_promotion && product.prices.price_sale > product.prices.price ? Math.round(product.prices.percent_discount) : 0
  const label = text || (off >= 1 ? `−${off}%` : '')
  return (
    label && (
      <span className="sticker pp-sticker" aria-hidden="true">
        {label}
      </span>
    )
  )
}

export function Assurance({ items, store, payments }: { items: { icon: string; text: string }[]; store: Store; payments: boolean }) {
  if (!items.length && !(payments && store.payments.length)) return null

  return (
    <div className="assure">
      {items.length > 0 && (
        <ul className="assure-list">
          {items.map((item, index) => (
            <li key={index}>
              <Icon name={item.icon} />
              {item.text}
            </li>
          ))}
        </ul>
      )}
      {payments && store.payments.length > 0 && <Payments payments={store.payments} />}
    </div>
  )
}

export default function ProductMain({ settings, store, model }: Props) {
  if (model.page !== 'product') return null
  const { product, siteUrl } = model
  const layout = (model.settings.product_layout as string) || 'landing'
  const chosen = (model.settings.product_gallery as string) || 'below'
  const gallery = layout === 'showcase' ? 'strip' : chosen === 'grid' && product.images.length < 2 ? 'below' : chosen
  const own = gallery === 'strip' || gallery === 'grid'
  const info = (model.settings.product_info as string) || 'accordion'
  const sticker = discount(product, settings.sticker)
  const listed = settings.benefits_from_description !== false ? bulletsOf(product.description) : []
  const benefits = listed.length ? listed : lines(settings.benefits)
  const trust = (settings.trust as Settings[]).filter((item) => item.text) as { icon: string; text: string }[]
  const tiers = settings.show_tiers !== false && product.tiers.length > 0
  // Na grade e na faixa, a foto da ProductView fica escondida: com o mesmo `sizes`, o navegador baixa uma só vez a primeira foto.
  const sizes = own ? STRIP_SIZES : PHOTO_SIZES
  const details = [
    product.description && { id: 'descricao', title: 'Descrição', open: settings.description_open, body: <Prose html={product.description} /> },
    settings.show_specifications && product.specifications && { id: 'detalhes', title: 'Detalhes', open: false, body: <Specs html={product.specifications} /> },
    settings.show_shipping && {
      id: 'entrega',
      title: settings.shipping_title || 'Entrega e trocas',
      open: false,
      body: (
        <div className="prose">
          <Rich value={settings.shipping_text} />
          {store.pages.length > 0 && (
            <ul>
              {store.pages.map((page) => (
                <li key={page.slug}>
                  <a href={`/atendimento/${page.slug}`}>{page.name}</a>
                </li>
              ))}
            </ul>
          )}
        </div>
      ),
    },
  ].filter(Boolean) as { id: string; title: string; open: boolean; body: ReactNode }[]

  const detailBlock =
    details.length > 0 &&
    (info === 'tabs' ? (
      <div className="info-tabs">
        {details.map((detail, index) => (
          <Fragment key={detail.id}>
            <input type="radio" name="informacoes" id={`info-${detail.id}`} defaultChecked={index === 0} />
            <label htmlFor={`info-${detail.id}`}>{detail.title}</label>
          </Fragment>
        ))}
        {details.map((detail) => (
          <section key={detail.id}>
            <h2>{detail.title}</h2>
            {detail.body}
          </section>
        ))}
      </div>
    ) : info === 'open' ? (
      <div className="info-open">
        {details.map((detail) => (
          <section key={detail.id}>
            <h2>{detail.title}</h2>
            {detail.body}
          </section>
        ))}
      </div>
    ) : (
      <div className="product-details">
        {details.map((detail) => (
          <Accordion key={detail.id} title={detail.title} open={detail.open}>
            {detail.body}
          </Accordion>
        ))}
      </div>
    ))

  return (
    <div
      id="comprar"
      className="product-page wrap"
      data-layout={layout}
      data-gallery={gallery}
      data-fit={settings.image_fit}
      data-info={info}
      style={badges(settings.first_badge, settings.last_badge)}
    >
      <JsonLd
        data={productSchema({
          id: product.id,
          name: product.name,
          url: `${siteUrl}/${product.slug}/p`,
          images: product.images,
          description: plain(product.description ?? '').slice(0, 5000) || undefined,
          brand: product.brand,
          category: product.trail.map((category) => category.name).join(' > ') || undefined,
          variations: product.variations,
          skus: product.skus,
          prices: product.prices,
          ratings: product.rated?.ratings,
          reviews: product.rated?.reviews,
        })}
      />
      {settings.show_breadcrumbs && <Crumbs trail={product.trail} current={product.name} siteUrl={siteUrl} />}

      {own && (
        // ponytail: a faixa e a grade mostram as fotos do produto, não as da variação escolhida; para trocá-las, elas teriam de ir para a ProductView.
        <ul className={gallery === 'strip' ? 'gallery-strip rail' : 'gallery-grid'} tabIndex={gallery === 'strip' ? 0 : undefined} aria-label={`Fotos de ${product.name}`}>
          {product.images.map((image, index) => (
            <li key={image.url}>
              <Image src={image.url} alt={index ? '' : product.name} fill sizes={sizes} loading={index > 1 ? 'lazy' : 'eager'} fetchPriority={index ? undefined : 'high'} />
              {index === 0 && sticker}
            </li>
          ))}
        </ul>
      )}

      <ProductView
        name={product.name}
        brand={settings.show_brand ? product.brand : undefined}
        images={product.images}
        prices={settings.show_installments ? product.prices : { ...product.prices, installments: undefined }}
        variations={product.variations}
        skus={product.skus}
        tiers={settings.show_tiers !== false ? product.tiers : []}
        flags={product.flags}
        ratings={settings.show_ratings ? product.rated?.ratings : undefined}
        warranty={settings.show_warranty ? product.warranty : undefined}
        installments={settings.show_installments ? product.installments : undefined}
        cashbacks={settings.show_cashback ? store.cashbacks : []}
        cashbackFormat={settings.cashback_format}
        cashbackThreshold={settings.cashback_threshold}
        cashbackFrom={settings.cashback_from}
        lowStock={settings.low_stock}
        groups={product.groups}
        sizes={sizes}
        thumb={THUMB}
        labels={{
          add: settings.add_label || 'Adicionar ao carrinho',
          tiers: settings.tiers_title || 'Escolha a quantidade',
          units: '{count} unidades',
          lowStock_one: 'Só resta {count} unidade',
          lowStock_other: 'Só restam {count} unidades',
          ...(settings.cashback_text && { cashback: cashbackText(settings.cashback_text) }),
          ...(settings.cashback_from_text && { cashbackFrom: cashbackText(settings.cashback_from_text) }),
        }}
      >
        {!own && sticker}
        <Checks items={benefits} className="checks pp-benefits" />
        {tiers && <QtyOne label={settings.one_label || '1 unidade'} note={unitNote(product)} />}
        <Assurance items={trust} store={store} payments={settings.show_payments !== false} />
        {settings.show_spend && product.spend && <SpendTiers tiers={product.spend} labels={{ ...(settings.spend_title && { title: settings.spend_title }), note: settings.spend_note }} />}
        {settings.show_kits && product.kits.map((kit) => <KitOffer key={kit.id} kit={kit} labels={settings.kits_title ? { eyebrow: settings.kits_title } : undefined} />)}
        {settings.show_video && product.video && <Video url={product.video} title={`Vídeo de ${product.name}`} sizes={PHOTO_SIZES} />}
        {detailBlock}
      </ProductView>
    </div>
  )
}
