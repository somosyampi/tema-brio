import type { ImageValue } from '@useyampi/storefront-core/model'
import { BUY_ANCHOR, Hint, Icon, Rich, type Props } from '../../src/shared'
import Image from '../../src/shims/image'

export default function KitStory({ id, settings, model, preview }: Props) {
  if (model.page !== 'landing') return null
  const image = settings.image as ImageValue | null
  if (!image && !settings.title && !settings.text?.length) return preview && <Hint>Escolha uma imagem ou escreva um título e um texto nos campos da seção.</Hint>
  const priority = model.sections[0]?.id === id

  return (
    <section className="block kit-story" data-pad="m">
      <div className="it-grid wrap" data-flip={settings.image_position === 'right' || undefined} data-ratio="square" data-count={image ? 1 : undefined}>
        {image && (
          <div className="it-media">
            <Image src={image.url} alt={image.alt ?? ''} fill sizes="(min-width: 900px) 50vw, 100vw" loading={priority ? 'eager' : 'lazy'} fetchPriority={priority ? 'high' : undefined} />
          </div>
        )}
        <div className="it-body">
          {settings.title && <h2>{settings.title}</h2>}
          <Rich value={settings.text} />
          {settings.button && (
            <div className="actions">
              <a className="button button-big" href={BUY_ANCHOR}>
                {settings.button}
                <Icon name="arrow-right" />
              </a>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
