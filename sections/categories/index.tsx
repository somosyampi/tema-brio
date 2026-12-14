import { https } from '@useyampi/store-components/lib/home'
import type { CategoryValue, ImageValue, Store } from '@useyampi/storefront-core/model'
import type { CSSProperties } from 'react'
import { Block, Icon, Intro, type Props } from '../../src/shared'
import Image from '../../src/shims/image'
import Link from '../../src/shims/link'

type Tile = { id: number; name: string; slug: string; cover: string | null; children: number }

function tiles(store: Store, items: { category: CategoryValue | null; image: ImageValue | null }[]): Tile[] {
  const all = store.categories.flatMap((category) => [category, ...(category.children?.data ?? [])])
  const known = new Map(all.map((category) => [category.id, category]))
  const tile = (category: CategoryValue, image?: ImageValue | null): Tile => {
    const found = known.get(category.id)
    const cover = image?.url ?? found?.category_cover
    return { id: category.id, name: category.name, slug: category.slug, cover: cover ? https(cover) : null, children: found?.children?.data.length ?? 0 }
  }
  const chosen = items.flatMap(({ category, image }) => (category ? [tile(category, image)] : []))
  // Sem escolha no editor, as categorias principais da loja: a seção já sai pronta.
  return chosen.length ? chosen : store.categories.map((category) => tile(category))
}

export default function Categories({ settings, store, model }: Props) {
  const categories = tiles(store, settings.items)
  if (!categories.length) return null
  const style = (model.settings.categories_style as string) || 'tiles'
  const columns = Number(settings.columns) || 4

  return (
    <Block settings={settings} name="categories">
      <div className="wrap">
        <Intro settings={settings} center={style === 'pills'} />
        <ul className="cat-grid" data-style={style} style={{ '--cols': Math.min(columns, categories.length) } as CSSProperties}>
          {categories.map((category, index) => (
            <li key={category.id}>
              <Link href={`/categoria/${category.slug}`} className="cat-link" data-tone={index % 3}>
                <span className="cat-media" data-empty={category.cover ? undefined : ''}>
                  {category.cover ? (
                    <Image src={category.cover} alt="" fill sizes={style === 'pills' ? '64px' : `(min-width: 900px) ${Math.round(100 / columns)}vw, 50vw`} />
                  ) : (
                    <span aria-hidden="true">{category.name.slice(0, 1)}</span>
                  )}
                </span>
                {style === 'list' && (
                  <span className="cat-index" aria-hidden="true">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                )}
                <span className="cat-name">{category.name}</span>
                <Icon name="arrow-right" />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </Block>
  )
}
