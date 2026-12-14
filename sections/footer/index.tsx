import { Payments } from '@useyampi/store-components/payments'
import { whatsappUrl } from '@useyampi/store-components/topbar'
import type { CSSProperties } from 'react'
import { Icon, route, type Props } from '../../src/shared'
import Image from '../../src/shims/image'
import Link from '../../src/shims/link'

const NETWORKS: Record<string, string> = { instagram: 'Instagram', facebook: 'Facebook', tiktok: 'TikTok', youtube: 'YouTube', pinterest: 'Pinterest', twitter: 'X' }

const cnpj = (digits: string) => digits.replace(/^(\d{2})(\d{3})(\d{3})(\d{4})(\d{2})$/, '$1.$2.$3/$4-$5')

export default function Footer({ settings, store, model }: Props) {
  const { company } = store
  const style = (model.settings.footer_style as string) || 'poster'
  const first = store.categories[0]
  const profiles = Object.entries(NETWORKS).flatMap(([network, label]) => {
    const url = settings[network] ? company.social[`${network}_url`] : null
    return url ? [{ network, label, url }] : []
  })
  const whatsapp = settings.whatsapp && company.whatsapp?.number ? company.whatsapp : null
  const phone = settings.phone && company.phone?.number ? company.phone : null
  const email = settings.email ? company.email : null
  const legal = [company.razao_social, company.cnpj && `CNPJ ${cnpj(company.cnpj)}`, company.address?.full_address].filter(Boolean)
  const logo = (
    <Link href="/" className="footer-logo">
      {store.logo_url && settings.logo ? <Image src={store.logo_url} alt={store.name} fill sizes="200px" /> : store.name}
    </Link>
  )
  const social = profiles.length > 0 && (
    <ul className="social" aria-label="Redes sociais">
      {profiles.map((profile) => (
        <li key={profile.network}>
          <a href={profile.url} target="_blank" rel="noopener" aria-label={profile.label} className="icon-button">
            <Icon name={profile.network} />
          </a>
        </li>
      ))}
    </ul>
  )
  const columns = (
    <>
      {settings.categories !== false && store.categories.length > 0 && (
        <nav aria-label="Categorias no rodapé" className="footer-col">
          <h2>{settings.categories_title || 'Loja'}</h2>
          <ul>
            {store.categories.map((category) => (
              <li key={category.id}>
                <Link href={`/categoria/${category.slug}`}>{category.name}</Link>
              </li>
            ))}
          </ul>
        </nav>
      )}
      {store.pages.length > 0 && (
        <nav aria-label="Atendimento" className="footer-col">
          <h2>{settings.pages_title || 'Ajuda'}</h2>
          <ul>
            {store.pages.map((page) => (
              <li key={page.slug}>
                <Link href={`/atendimento/${page.slug}`}>{page.name}</Link>
              </li>
            ))}
          </ul>
        </nav>
      )}
      {(whatsapp || phone || email) && (
        <div className="footer-col">
          <h2>{settings.contact_title || 'Fale com a gente'}</h2>
          <ul>
            {whatsapp && (
              <li>
                <a href={whatsappUrl(whatsapp)} target="_blank" rel="noopener nofollow">
                  WhatsApp {whatsapp.formated_number}
                </a>
              </li>
            )}
            {phone && (
              <li>
                <a href={`tel:+55${phone.number.replace(/\D/g, '')}`}>{phone.formated_number}</a>
              </li>
            )}
            {email && (
              <li>
                <a href={`mailto:${email}`}>{email}</a>
              </li>
            )}
          </ul>
        </div>
      )}
    </>
  )
  const bottom = (
    <div className="footer-bottom">
      {settings.payments !== false && store.payments.length > 0 && <Payments payments={store.payments} />}
      <p className="footer-legal">
        © {new Date().getFullYear()} {store.name}
        {legal.map((item) => (
          <span key={item}> · {item}</span>
        ))}
      </p>
    </div>
  )

  return (
    <footer className="site-footer" data-style={style}>
      <div className="wrap">
        {style === 'poster' && settings.cta_title && (
          <div className="footer-cta">
            <h2>{settings.cta_title}</h2>
            {settings.cta_text && <p className="lede">{settings.cta_text}</p>}
            {settings.cta_label && (
              <Link href={settings.cta_link ? route(settings.cta_link, store) : first ? `/categoria/${first.slug}` : '/'} className="button button-big">
                {settings.cta_label}
                <Icon name="arrow-right" />
              </Link>
            )}
          </div>
        )}

        {style === 'compact' ? (
          <div className="footer-row">
            {logo}
            <ul className="footer-links">
              {store.categories.slice(0, 4).map((category) => (
                <li key={category.id}>
                  <Link href={`/categoria/${category.slug}`}>{category.name}</Link>
                </li>
              ))}
              {store.pages.map((page) => (
                <li key={page.slug}>
                  <Link href={`/atendimento/${page.slug}`}>{page.name}</Link>
                </li>
              ))}
            </ul>
            {social}
          </div>
        ) : (
          <div className="footer-grid">
            <div className="footer-brand">
              {logo}
              {settings.description && store.description && <p>{store.description}</p>}
              {social}
            </div>
            {columns}
          </div>
        )}

        {bottom}
      </div>

      {style === 'poster' && settings.wordmark && (
        <p className="footer-wordmark" aria-hidden="true" style={{ '--chars': Math.max(store.name.length, 4) } as CSSProperties}>
          {store.name}
        </p>
      )}
    </footer>
  )
}
