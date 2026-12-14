import type { ImageValue } from '@useyampi/storefront-core/model'
import { Block, Icon, Intro, type Props, type Settings } from '../../src/shared'
import Image from '../../src/shims/image'

export default function Bento({ settings }: Props) {
  const items = (settings.items as Settings[]).filter((item) => item.title || item.text || item.image)
  if (!items.length) return null
  const layout = (settings.layout as string) || 'bento'

  return (
    <Block settings={settings} name="bento">
      <div className="wrap">
        <Intro settings={settings} />
        <ul className="bento-grid" data-layout={layout} data-count={items.length}>
          {items.map((item, index) => {
            const image = item.image as ImageValue | null
            const tone = layout !== 'list' && item.tone !== 'auto' ? item.tone : undefined
            return (
              <li key={index} className="bento-tile" data-size={layout === 'bento' ? item.size : undefined} data-tone={tone} data-scheme={tone} data-image={image ? '' : undefined}>
                {image && <Image className="bento-image" src={image.url} alt={image.alt} fill sizes="(min-width: 900px) 40vw, 90vw" />}
                {item.icon && item.icon !== 'none' && (
                  <span className="bento-icon">
                    <Icon name={item.icon} />
                  </span>
                )}
                <div className="bento-text">
                  {item.title && <h3>{item.title}</h3>}
                  {item.text && <p>{item.text}</p>}
                </div>
                {layout === 'list' && <span className="bento-index">{String(index + 1).padStart(2, '0')}</span>}
              </li>
            )
          })}
        </ul>
      </div>
    </Block>
  )
}
