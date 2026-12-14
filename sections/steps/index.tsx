import type { ImageValue } from '@useyampi/storefront-core/model'
import { BUY_ANCHOR, Block, Icon, Intro, pageProduct, route, type Props, type Settings } from '../../src/shared'
import Image from '../../src/shims/image'
import Link from '../../src/shims/link'

export default function Steps({ settings, store, model }: Props) {
  const items = (settings.items as Settings[]).filter((item) => item.title || item.text)
  if (!items.length) return null
  const icons = settings.marker === 'icon'
  const href = settings.cta_link ? route(settings.cta_link, store) : pageProduct(model) ? BUY_ANCHOR : null

  return (
    <Block settings={settings} name="steps">
      <div className="steps-layout wrap" data-layout={settings.layout}>
        <Intro settings={settings} center={settings.layout !== 'timeline'} />
        <ol className="steps-list" data-count={items.length}>
          {items.map((item, index) => {
            const image = item.image as ImageValue | null
            return (
              <li key={index} className="step">
                <span className="step-marker" aria-hidden="true">
                  {icons && item.icon !== 'none' ? <Icon name={item.icon} /> : String(index + 1).padStart(2, '0')}
                </span>
                {image && (
                  <span className="step-image">
                    <Image src={image.url} alt={image.alt} fill sizes="(min-width: 900px) 30vw, 90vw" />
                  </span>
                )}
                {item.title && <h3>{item.title}</h3>}
                {item.text && <p>{item.text}</p>}
              </li>
            )
          })}
        </ol>
        {settings.cta_label && href && (
          <p className="steps-cta">
            {href.startsWith('#') ? (
              <a className="button button-big" href={href}>
                {settings.cta_label}
                <Icon name="arrow-right" />
              </a>
            ) : (
              <Link className="button button-big" href={href}>
                {settings.cta_label}
                <Icon name="arrow-right" />
              </Link>
            )}
          </p>
        )}
      </div>
    </Block>
  )
}
