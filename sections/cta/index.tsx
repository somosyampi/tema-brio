import type { ImageValue } from '@useyampi/storefront-core/model'
import { LandingCountdown } from '@useyampi/store-components/landing-countdown'
import { Actions, BUY_ANCHOR, Icon, Marquee, lines, pageProduct, type Props } from '../../src/shared'
import Image from '../../src/shims/image'

export default function Cta({ settings, store, model }: Props) {
  const first = store.categories[0]
  const fallback = pageProduct(model) ? BUY_ANCHOR : first ? `/categoria/${first.slug}` : '/'
  const image = settings.image as ImageValue | null
  const layout = (settings.layout as string) || 'poster'
  const trust = lines(settings.trust)

  return (
    <section className="block cta-final" data-layout={layout} data-scheme={image ? 'overlay' : settings.scheme || 'accent'} data-pad={settings.padding || 'l'} data-image={image ? '' : undefined}>
      {image && <Image className="cta-bg" src={image.url} alt="" fill sizes="100vw" />}
      {layout === 'marquee' && settings.title && (
        <>
          <h2 className="sr-only">{settings.title}</h2>
          <Marquee items={[<span key="title">{settings.title}</span>]} separator="✦" speed={18} className="marquee cta-marquee" fill={4} decorative />
        </>
      )}
      <div className="cta-inner wrap">
        <div className="cta-copy">
          {settings.eyebrow && <p className="kicker">{settings.eyebrow}</p>}
          {layout !== 'marquee' && settings.title && <h2 className="cta-title">{settings.title}</h2>}
          {settings.text && <p className="lede">{settings.text}</p>}
        </div>
        <div className="cta-action">
          {settings.countdown !== 'off' && <LandingCountdown settings={{ mode: settings.countdown, ends_at: settings.ends_at, title: settings.countdown_title }} />}
          <Actions settings={settings} store={store} fallback={fallback} />
          {trust.length > 0 && (
            <ul className="cta-trust">
              {trust.map((item, index) => (
                <li key={index}>
                  <Icon name="tick" />
                  {item}
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </section>
  )
}
