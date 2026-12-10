import { BUY_ANCHOR, Block, Checks, Icon, Intro, lines, pageProduct, route, type Props } from '../../src/shared'
import Link from '../../src/shims/link'

export default function Guarantee({ id, settings, store, model }: Props) {
  const ring = `selo-${id}`
  const href = settings.cta_link ? route(settings.cta_link, store) : pageProduct(model) ? BUY_ANCHOR : null

  return (
    <Block settings={settings} name="guarantee">
      <div className="gt-grid wrap" data-layout={settings.layout}>
        <div className="gt-seal" data-spin={settings.spin || undefined} role="img" aria-label={[settings.number, settings.unit, settings.seal_text].filter(Boolean).join(' ')}>
          <svg className="gt-ring" viewBox="0 0 200 200" aria-hidden="true">
            <defs>
              <path id={ring} d="M100 100m-80 0a80 80 0 1 1 160 0a80 80 0 1 1-160 0" />
            </defs>
            <text>
              <textPath href={`#${ring}`} textLength="500" lengthAdjust="spacing">
                {settings.seal_text}
              </textPath>
            </text>
          </svg>
          <span className="gt-core" aria-hidden="true">
            <strong>{settings.number}</strong>
            {settings.unit && <span>{settings.unit}</span>}
          </span>
        </div>
        <div className="gt-copy">
          <Intro settings={settings} center={settings.layout === 'center'} />
          <Checks items={lines(settings.points)} />
          {settings.cta_label && href && (
            <p>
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
      </div>
    </Block>
  )
}
