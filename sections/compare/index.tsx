import type { ImageValue } from '@useyampi/storefront-core/model'
import { BUY_ANCHOR, Block, Icon, Intro, pageProduct, route, type Props, type Settings } from '../../src/shared'
import Image from '../../src/shims/image'
import Link from '../../src/shims/link'

const MARKS: Record<string, [icon: string, label: string]> = { yes: ['tick', 'Sim'], no: ['close', 'Não'], partial: ['minus', 'Em parte'] }

function Cell({ value, text }: { value: string; text?: string }) {
  if (value === 'text') return <span className="cmp-text">{text}</span>
  const [icon, label] = MARKS[value] ?? MARKS.no
  return (
    <span className="cmp-mark" data-v={value}>
      <Icon name={icon} />
      <span className="sr-only">{label}</span>
    </span>
  )
}

export default function Compare({ settings, store, model }: Props) {
  const rows = (settings.rows as Settings[]).filter((row) => row.feature)
  if (!rows.length) return null
  const layout = (settings.layout as string) || 'table'
  const us = settings.us_label || store.name
  const them = settings.them_label || 'Outras opções'
  const page = pageProduct(model)
  const image = settings.image as ImageValue | null
  const photo = image?.url ?? page?.images[0]?.url
  const thumb = photo && (
    <span className="cmp-photo">
      <Image src={photo} alt="" width={96} height={96} />
    </span>
  )
  const href = settings.cta_link ? route(settings.cta_link, store) : page ? BUY_ANCHOR : null
  const card = (side: 'us' | 'them') => (
    <div className={`cmp-card cmp-card-${side}`}>
      <p className="cmp-head">
        {side === 'us' && thumb}
        {side === 'us' ? us : them}
      </p>
      <ul>
        {rows.map((row, index) => (
          <li key={index} data-v={row[side]}>
            <Cell value={row[side] === 'text' ? (side === 'us' ? 'yes' : 'partial') : row[side]} />
            <span>
              {row.feature}
              {row[side] === 'text' && row[`${side}_text`] && <small>{row[`${side}_text`]}</small>}
            </span>
          </li>
        ))}
      </ul>
    </div>
  )

  return (
    <Block settings={settings} name="compare">
      <div className="wrap">
        <Intro settings={settings} center />
        {layout === 'table' ? (
          <div className="cmp-scroll">
            <table className="cmp-table">
              <thead>
                <tr>
                  <td />
                  <th scope="col" className="cmp-us">
                    {thumb}
                    {us}
                  </th>
                  <th scope="col" className="cmp-them">
                    {them}
                  </th>
                </tr>
              </thead>
              <tbody>
                {rows.map((row, index) => (
                  <tr key={index}>
                    <th scope="row">{row.feature}</th>
                    <td className="cmp-us">
                      <Cell value={row.us} text={row.us_text} />
                    </td>
                    <td className="cmp-them">
                      <Cell value={row.them} text={row.them_text} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="cmp-cards" data-layout={layout}>
            {card('us')}
            {layout === 'versus' && (
              <span className="cmp-vs" aria-hidden="true">
                vs
              </span>
            )}
            {card('them')}
          </div>
        )}
        {settings.cta_label && href && (
          <p className="cmp-cta">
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
