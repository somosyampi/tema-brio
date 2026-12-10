import { Icon, Marquee, type Props, type Settings } from '../../src/shared'

export default function MarqueeSection({ settings }: Props) {
  const items = (settings.items as Settings[]).filter((item) => item.text)
  if (!items.length) return null
  const separator = settings.separator === 'none' ? '' : settings.separator
  const nodes = items.map((item, index) => (
    <span key={index} className="marquee-item">
      {item.icon && item.icon !== 'none' && <Icon name={item.icon} />}
      {item.text}
    </span>
  ))
  const tilt = settings.style === 'tilt'

  return (
    <section className="block marquee-block" data-style={settings.style} data-size={settings.size} data-scheme={settings.scheme || 'accent'} data-pad={settings.padding || 'none'}>
      <Marquee items={nodes} speed={settings.speed} reverse={settings.reverse} separator={separator} className="marquee marquee-main" />
      {tilt && <Marquee items={nodes} speed={settings.speed} reverse={!settings.reverse} separator={separator} className="marquee marquee-cross" decorative />}
    </section>
  )
}
