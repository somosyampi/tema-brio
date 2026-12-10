import { Hint, Rich, type Props, type Settings } from '../../src/shared'

export default function KitFaq({ id, settings, model, preview }: Props) {
  if (model.page !== 'landing') return null
  const items = (settings.items as Settings[]).filter((item) => item.question)
  if (!items.length) return preview && <Hint>Escreva as perguntas e as respostas nos campos da seção.</Hint>

  return (
    <section className="block faq kit-faq" data-pad="m">
      <div className="faq-grid wrap" data-layout="stacked">
        {settings.title && (
          <header className="intro" data-align="center">
            <div className="intro-text">
              <h2>{settings.title}</h2>
            </div>
          </header>
        )}
        <div className="faq-list">
          {items.map((item, index) => (
            <details key={index} className="faq-item" name={`faq-${id}`} open={index === 0}>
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
    </section>
  )
}
