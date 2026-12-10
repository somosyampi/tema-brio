import { Block, Intro, More, Rich, route, type Props, type Settings } from '../../src/shared'

export default function Faq({ id, settings, store }: Props) {
  const items = (settings.items as Settings[]).filter((item) => item.question)
  if (!items.length) return null

  return (
    <Block settings={settings} name="faq">
      <div className="faq-grid wrap" data-layout={settings.layout}>
        <Intro settings={settings} center={settings.layout !== 'split'} link={settings.link_label && <More href={route(settings.link, store)} label={settings.link_label} />} />
        <div className="faq-list">
          {items.map((item, index) => (
            // `name` igual em todos: o navegador fecha uma pergunta ao abrir outra.
            <details key={index} className="faq-item" name={settings.single ? `faq-${id}` : undefined} open={settings.first_open && index === 0}>
              <summary>
                <span className="faq-number" aria-hidden="true">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <h3>{item.question}</h3>
                <span className="faq-toggle" aria-hidden="true" />
              </summary>
              <Rich value={item.answer} />
            </details>
          ))}
        </div>
      </div>
    </Block>
  )
}
