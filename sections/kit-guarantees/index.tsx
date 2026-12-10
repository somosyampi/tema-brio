import { Icon, type Props, type Settings } from '../../src/shared'

export default function KitGuarantees({ settings, model }: Props) {
  if (model.page !== 'landing') return null
  const items = (settings.items as Settings[]).filter((item) => item.title)
  if (!items.length) return null

  return (
    <section className="block kit-guarantees" data-pad="m" data-style={model.settings.lp_guarantees || 'tiles'}>
      <div className="wrap">
        {settings.title && <h2 className="kg-title">{settings.title}</h2>}
        <ul className="kg-list" data-count={items.length}>
          {items.map((item, index) => (
            <li key={index} className="kg-item">
              {item.icon && (
                <span className="kg-icon">
                  <Icon name={item.icon} />
                </span>
              )}
              <strong>{item.title}</strong>
              {item.text && <p>{item.text}</p>}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
