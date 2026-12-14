import type { CardProduct } from '@useyampi/store-components/lib/types'
import type { CollectionValue } from '@useyampi/storefront-core/model'
import { ExampleProducts, Products } from '../../src/card'
import { Block, Hint, Intro, More, route, type Props } from '../../src/shared'

export default function Shelf({ settings, store, model, preview }: Props) {
  const collection = settings.collection as CollectionValue | null
  const chosen = settings.products as CardProduct[]
  const products = chosen.length ? chosen : (collection?.products ?? [])
  const columns = Number(settings.columns) || 4
  const title = settings.title || collection?.name
  const href = settings.link ? route(settings.link, store) : collection ? `/colecao/${collection.slug}` : null

  if (!products.length)
    return (
      preview && (
        <Block settings={settings} name="shelf">
          <div className="wrap">
            <Intro settings={{ ...settings, title: title || 'Vitrine de produtos' }} />
            <ExampleProducts model={model} columns={columns} count={columns} />
            <Hint>Escolha os produtos ou uma coleção para esta vitrine.</Hint>
          </div>
        </Block>
      )
    )

  return (
    <Block settings={settings} name="shelf">
      <div className="wrap">
        <Intro settings={{ ...settings, title }} link={settings.link_label && href && <More href={href} label={settings.link_label} />} />
        <Products products={products} model={model} layout={settings.layout} columns={columns} mobile={Number(settings.columns_mobile) || 2} ranked={settings.ranked} />
      </div>
    </Block>
  )
}
