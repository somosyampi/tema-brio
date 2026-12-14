import type { ImageValue } from '@useyampi/storefront-core/model'
import { Texture } from '../../src/art'
import { BeforeAfter } from '../../src/before-after'
import { Block, Checks, Intro, lines, type Props } from '../../src/shared'
import Image from '../../src/shims/image'

export default function BeforeAfterSection({ settings }: Props) {
  const panes = (['before', 'after'] as const).map((kind) => {
    const image = settings[kind] as ImageValue | null
    const label = settings[`${kind}_label`] as string
    return (
      <figure key={kind} className={`ba-pane ba-${kind}`}>
        {image ? <Image src={image.url} alt={image.alt || label} fill sizes="(min-width: 900px) 55vw, 100vw" /> : <Texture kind={kind} />}
        {label && <figcaption>{label}</figcaption>}
      </figure>
    )
  })

  return (
    <Block settings={settings} name="before-after">
      <div className="ba-grid wrap" data-flip={settings.flip || undefined} data-ratio={settings.ratio} data-layout={settings.layout}>
        <div className="ba-copy">
          <Intro settings={settings} />
          <Checks items={lines(settings.points)} />
        </div>
        {settings.layout === 'side' ? (
          <div className="ba-side">{panes}</div>
        ) : (
          <div>
            <BeforeAfter>{panes}</BeforeAfter>
            <p className="ba-tip" aria-hidden="true">
              ⟷ Arraste para comparar
            </p>
          </div>
        )}
      </div>
    </Block>
  )
}
