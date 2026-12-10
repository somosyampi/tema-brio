import type { CSSProperties } from 'react'
import { Block, Intro, Marquee, route, type Props, type Settings } from '../../src/shared'
import Image from '../../src/shims/image'
import Link from '../../src/shims/link'

const EXAMPLES = ['Revista', 'Portal', 'Podcast', 'Jornal', 'Canal'].map((name) => ({ name, image: null, link: null }))

export default function Logos({ settings, store, preview }: Props) {
  const items = (settings.items as Settings[]).filter((item) => item.image || item.name)
  const logos = items.length || !preview ? items : EXAMPLES
  if (!logos.length) return null
  const marks = logos.map((logo, index) => {
    const mark = logo.image ? <Image src={logo.image.url} alt={logo.image.alt || logo.name || ''} width={240} height={120} sizes="240px" /> : <span className="logo-word">{logo.name}</span>
    return logo.link ? (
      <Link key={index} href={route(logo.link, store)}>
        {mark}
      </Link>
    ) : (
      <span key={index}>{mark}</span>
    )
  })

  return (
    <Block settings={settings} name="logos">
      <div className="logos-row wrap" data-layout={settings.layout} data-mono={settings.monochrome || undefined} style={{ '--logo-h': `${settings.height ?? 32}px` } as CSSProperties}>
        <Intro settings={settings} />
        {settings.layout === 'marquee' ? (
          <Marquee items={marks} separator="" speed={40} />
        ) : (
          <ul className="logo-list">
            {marks.map((mark, index) => (
              <li key={index}>{mark}</li>
            ))}
          </ul>
        )}
      </div>
    </Block>
  )
}
