import type { Store } from '@useyampi/storefront-core/model'
import type { CSSProperties } from 'react'
import { Marquee, route, type Props, type Settings } from '../../src/shared'
import Link from '../../src/shims/link'

function payment({ payment_methods }: Store) {
  const pix = payment_methods.find((method) => method.type === 'pix')?.discount_percent
  const installments = payment_methods.find((method) => method.type === 'credit_card')?.installments?.interest_free
  return [pix ? `${pix}% off no Pix` : null, installments && installments > 1 ? `Até ${installments}x sem juros` : null, 'Compra segura'].filter((text): text is string => !!text)
}

export default function Announcement({ settings, store, model }: Props) {
  if (settings.only_home && model.page !== 'home') return null
  const written = (settings.messages as Settings[]).filter((message) => message.text)
  const messages = written.length ? written : payment(store).map((text) => ({ text, link: null }))
  const items = messages.map((message, index) =>
    message.link ? (
      <Link key={index} href={route(message.link, store)}>
        {message.text}
      </Link>
    ) : (
      <span key={index}>{message.text}</span>
    ),
  )
  const separator = settings.separator === 'none' ? '' : settings.separator
  const colors = { '--bar-bg': settings.background ?? undefined, '--bar-fg': settings.color ?? undefined } as CSSProperties

  return (
    <aside className="announcement" data-style={settings.style} style={colors} aria-label="Avisos da loja">
      {settings.style === 'static' ? (
        <ul className="announcement-static wrap">
          {items.map((item, index) => (
            <li key={index}>{item}</li>
          ))}
        </ul>
      ) : (
        <Marquee items={items} speed={settings.speed} separator={separator} fill={10} />
      )}
    </aside>
  )
}
