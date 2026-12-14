import type { Banner } from '@useyampi/store-components/lib/home'
import type { RichText as RichValue } from '@useyampi/store-components/lib/rich-text'
import { toRoute } from '@useyampi/store-components/lib/routes'
import type { Prices } from '@useyampi/store-components/lib/types'
import { Prose } from '@useyampi/store-components/prose'
import { RichText } from '@useyampi/store-components/rich-text'
import type { Model, Store } from '@useyampi/storefront-core/model'
import type { SectionProps } from '@useyampi/storefront-core/sections'
import type { CSSProperties, ReactNode } from 'react'
import { ICONS } from './icons'
import { getImageProps } from './shims/image'
import Link from './shims/link'

export type Settings = Record<string, any>
export type Props = SectionProps<Settings>

export const EXAMPLE_IMAGE = '/_yampi/tema/placeholder.svg'
export const exampleBanner = (id: number): Banner => ({ id, name: '', link: null, image_url: EXAMPLE_IMAGE, mobile_image_url: null, dimensions: null })

// A primeira seção da página é a que costuma ter o maior elemento da tela (LCP): só ela carrega a imagem sem esperar.
export const isFirst = (model: Model, id: string) => model.sections[0]?.id === id

export const route = (link: string | null | undefined, store: Store) => toRoute(link || '/', store.base_url)

export const lines = (text: string | null | undefined) =>
  (text ?? '')
    .split('\n')
    .map((line) => line.trim())
    .filter(Boolean)

export const pageProduct = (model: Model) => (model.page === 'product' || model.page === 'landing' ? model.product : null)

export const BUY_ANCHOR = '#comprar'

export function pixPrice(prices: Prices, store: Store) {
  if (prices.pix && prices.pix.discount_percent > 0) return prices.pix.price
  const percent = store.payment_methods.find((method) => method.type === 'pix')?.discount_percent ?? 0
  return percent > 0 ? Math.round(prices.price * (100 - percent)) / 100 : null
}

export function Hint({ children }: { children: ReactNode }) {
  return <p className="hint">{children}</p>
}

export function Icon({ name, className = 'icon' }: { name: string; className?: string }) {
  const d = ICONS[name]
  if (!d) return null

  return (
    <svg className={className} viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={d} />
    </svg>
  )
}

export function Rich({ value }: { value: string | RichValue | null }) {
  if (!value?.length) return null
  return typeof value === 'string' ? <Prose html={value} /> : <RichText value={value} />
}

export const ownColors = (settings: Settings) => ({ '--bg': settings.background ?? undefined, '--fg': settings.color ?? undefined }) as CSSProperties

export function Block({ settings, name, children, id }: { settings: Settings; name: string; children: ReactNode; id?: string }) {
  return (
    <section id={id} className={`block ${name}`} data-scheme={settings.scheme || 'bg'} data-pad={settings.padding || 'm'} style={ownColors(settings)}>
      {children}
    </section>
  )
}

export function Intro({ settings, link, center }: { settings: Settings; link?: ReactNode; center?: boolean }) {
  const { eyebrow, title, text } = settings
  if (!eyebrow && !title && !text && !link) return null

  return (
    <header className="intro" data-align={center || settings.align === 'center' ? 'center' : undefined}>
      <div className="intro-text">
        {eyebrow && <p className="kicker">{eyebrow}</p>}
        {title && <h2>{title}</h2>}
        {typeof text === 'string' ? text && <p className="lede">{text}</p> : <Rich value={text} />}
      </div>
      {link}
    </header>
  )
}

export function More({ href, label }: { href: string; label: string }) {
  return (
    <Link href={href} className="more">
      {label}
      <Icon name="arrow-right" />
    </Link>
  )
}

export function Actions({ settings, store, fallback }: { settings: Settings; store: Store; fallback?: string }) {
  const buttons = [
    { label: settings.cta_label, link: settings.cta_link || fallback, className: 'button button-big' },
    { label: settings.cta2_label, link: settings.cta2_link, className: 'button button-secondary button-big' },
  ].filter((button) => button.label)
  if (!buttons.length) return null

  return (
    <div className="actions">
      {buttons.map((button) => {
        const content = (
          <>
            {button.label}
            {button.className === 'button button-big' && <Icon name="arrow-right" />}
          </>
        )
        return button.link?.startsWith('#') ? (
          <a key={button.className} href={button.link} className={button.className}>
            {content}
          </a>
        ) : (
          <Link key={button.className} href={route(button.link, store)} className={button.className}>
            {content}
          </Link>
        )
      })}
    </div>
  )
}

export function Checks({ items, className = 'checks' }: { items: string[]; className?: string }) {
  if (!items.length) return null

  return (
    <ul className={className}>
      {items.map((item, index) => (
        <li key={index}>
          <Icon name="tick" />
          {item}
        </li>
      ))}
    </ul>
  )
}

type MarqueeProps = { items: ReactNode[]; speed?: number; reverse?: boolean; separator?: string; className?: string; fill?: number; decorative?: boolean }

// Cada cópia tem de ser mais larga que a tela, senão sobra um buraco no fim da volta: poucos itens se repetem.
export function Marquee({ items, speed = 30, reverse = false, separator = '✦', className = 'marquee', fill = 8, decorative = false }: MarqueeProps) {
  const times = Math.max(1, Math.ceil(fill / Math.max(items.length, 1)))
  const list = (copy: boolean) => (
    <ul className="marquee-list" inert={copy || decorative || undefined}>
      {Array.from({ length: times }, () => items)
        .flat()
        .map((item, index) => (
          <li key={index} inert={(!copy && index >= items.length) || undefined}>
            {item}
            {separator && (
              <span className="marquee-sep" aria-hidden="true">
                {separator}
              </span>
            )}
          </li>
        ))}
    </ul>
  )

  return (
    <div className={className} data-reverse={reverse || undefined} style={{ '--speed': `${Math.max(6, speed) * times}s` } as CSSProperties}>
      <div className="marquee-track">
        {list(false)}
        {list(true)}
      </div>
      {!decorative && (
        <label className="marquee-toggle">
          <input type="checkbox" />
          <span className="sr-only">Pausar a faixa</span>
        </label>
      )}
    </div>
  )
}

const PORTRAIT = { width: 800, height: 1000 }
const WIDE = { width: 1440, height: 640 }

const size = (banner: Banner, art: 'desktop' | 'mobile', fallback: { width: number; height: number }) => ({
  width: Math.round(Number(banner.dimensions?.[art].width)) || fallback.width,
  height: Math.round(Number(banner.dimensions?.[art].height)) || fallback.height,
})

type ArtProps = { banner: Banner; store: Store; sizes: string; priority?: boolean; className?: string; link?: boolean; portrait?: boolean }

export function Art({ banner, store, sizes, priority = false, className, link = true, portrait = false }: ArtProps) {
  const common = { alt: banner.name, sizes, loading: priority ? 'eager' : 'lazy', fetchPriority: priority ? 'high' : undefined } as const
  const desktop = getImageProps({ ...common, src: banner.image_url, ...size(banner, 'desktop', portrait ? PORTRAIT : WIDE) }).props
  const mobile = banner.mobile_image_url && getImageProps({ ...common, src: banner.mobile_image_url, ...size(banner, 'mobile', PORTRAIT) }).props

  const picture = (
    <picture className={className}>
      {mobile && <source media="(max-width: 699px)" srcSet={mobile.srcSet ?? mobile.src} sizes={sizes} width={mobile.width} height={mobile.height} />}
      <img {...desktop} />
    </picture>
  )

  return link && banner.link ? <Link href={route(banner.link, store)}>{picture}</Link> : picture
}
