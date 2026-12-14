import type { Banner } from '@useyampi/store-components/lib/home'
import type { CSSProperties } from 'react'
import { Stage } from '../../src/art'
import { Actions, Art, exampleBanner, isFirst, type Props } from '../../src/shared'

export default function Hero({ id, settings, store, model, preview }: Props) {
  const banners: Banner[] = settings.banners.length || !preview ? settings.banners : [exampleBanner(-1)]
  const style = (model.settings.hero_style as string) || 'poster'
  const priority = isFirst(model, id)
  const sizes = style === 'split' ? '(min-width: 900px) 50vw, 100vw' : '100vw'
  const first = store.categories[0]
  const fallback = first ? `/categoria/${first.slug}` : '/'
  const text = (settings.eyebrow || settings.title || settings.text || settings.cta_label) && (
    <div className="hero-text">
      {settings.sticker && <p className="sticker hero-sticker">{settings.sticker}</p>}
      {settings.eyebrow && <p className="kicker">{settings.eyebrow}</p>}
      {settings.title && <h2 className="hero-title">{settings.title}</h2>}
      {settings.text && <p className="lede">{settings.text}</p>}
      <Actions settings={settings} store={store} fallback={fallback} />
    </div>
  )
  const media = (
    <div className="hero-media" data-art={banners.length ? undefined : ''}>
      {banners.length ? (
        // ponytail: sem troca automática, que pede JavaScript; as setas e os marcadores são os do navegador (::scroll-button), onde houver.
        <ul className="hero-slides rail" data-count={banners.length} tabIndex={banners.length > 1 ? 0 : undefined} aria-label={banners.length > 1 ? 'Banners' : undefined}>
          {banners.map((banner, index) => (
            <li key={banner.id}>
              <Art banner={banner} store={store} sizes={sizes} priority={priority && index === 0} link={!text} portrait={style === 'split'} />
            </li>
          ))}
        </ul>
      ) : (
        <Stage />
      )}
    </div>
  )
  if (!banners.length && !text) return null

  return (
    <section
      className="hero"
      data-style={style}
      data-height={settings.height}
      data-align={settings.align}
      data-scheme={style === 'poster' && banners.length ? 'overlay' : settings.scheme || 'bg'}
      data-under-header={(priority && style === 'poster' && banners.length > 0) || undefined}
      style={{ '--shade': `${settings.overlay ?? 35}%` } as CSSProperties}
    >
      <div className="hero-inner">
        {style === 'stack' ? (
          <>
            {text}
            {media}
          </>
        ) : (
          <>
            {media}
            {text}
          </>
        )}
      </div>
    </section>
  )
}
