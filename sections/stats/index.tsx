import { plural } from '@useyampi/store-components/lib/labels'
import { Block, Hint, Intro, Marquee, pageProduct, type Props, type Settings } from '../../src/shared'

const EXAMPLES = [
  { value: '+10 mil', label: 'pedidos entregues' },
  { value: '98%', label: 'recomendam' },
  { value: '24 h', label: 'para o pedido sair' },
]

export default function Stats({ settings, model, preview }: Props) {
  const written = (settings.items as Settings[]).filter((item) => item.value).map((item) => ({ value: item.value as string, label: (item.label as string) || '' }))
  const ratings = settings.show_rating !== false ? pageProduct(model)?.rated?.ratings : null
  const rated = ratings?.total
    ? [{ value: `${Number(ratings.average_rating).toLocaleString('pt-BR', { minimumFractionDigits: 1, maximumFractionDigits: 1 })} ★`, label: plural('nota em {count} avaliação', 'nota em {count} avaliações', ratings.total) }]
    : []
  const items = [...rated, ...written]
  const example = !items.length && preview
  if (!items.length && !example) return null
  const shown = example ? EXAMPLES : items
  const list = shown.map((item, index) => (
    <span key={index} className="stat">
      <strong>{item.value}</strong>
      {item.label && <span>{item.label}</span>}
    </span>
  ))

  return (
    <Block settings={settings} name="stats">
      <div className="wrap">
        <Intro settings={settings} center />
        {settings.layout === 'ticker' ? (
          <Marquee items={list} separator="✦" speed={40} />
        ) : (
          <ul className="stats-list" data-layout={settings.layout} data-count={shown.length}>
            {list.map((item, index) => (
              <li key={index}>{item}</li>
            ))}
          </ul>
        )}
        {example && <Hint>Exemplo: escreva os números da sua loja nos campos da seção. Use só números verdadeiros.</Hint>}
      </div>
    </Block>
  )
}
