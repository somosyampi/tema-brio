import { Actions, Block, Rich, type Props } from '../../src/shared'

export default function RichTextSection({ settings, store }: Props) {
  return (
    <Block settings={settings} name="rich-text">
      <div className="rt-body wrap" data-align={settings.align} data-size={settings.size}>
        {settings.eyebrow && <p className="kicker">{settings.eyebrow}</p>}
        {settings.title && <h2>{settings.title}</h2>}
        <Rich value={settings.text} />
        <Actions settings={settings} store={store} />
      </div>
    </Block>
  )
}
