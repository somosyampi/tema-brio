import { LandingOffer } from '@useyampi/store-components/landing-offer'
import { QtyOne } from '../../src/qty'
import { Checks, lines, type Props } from '../../src/shared'
import { Assurance, badges, bulletsOf, discount, PHOTO_SIZES, THUMB, unitNote } from '../product-main'

const TRUST_ICONS = ['lock', 'truck', 'return', 'shield', 'chat', 'gift']

export default function KitOffer({ settings, store, model }: Props) {
  if (model.page !== 'landing') return null
  const global = model.settings
  const product = model.product
  const { name, images, prices, installments, variations, skus, flags, tiers, spend, kits, rated } = product
  const trust = lines(global.lp_trust).map((text, index) => ({ icon: TRUST_ICONS[index % TRUST_ICONS.length], text }))

  return (
    <div className="product-page lp-offer wrap" data-layout="landing" data-offer={global.lp_offer || 'split'} data-gallery="below" style={badges(global.lp_first_badge, global.lp_last_badge)}>
      <LandingOffer
        settings={settings}
        product={{ name, images, prices, installments, variations, skus, flags, tiers, spend, kits, rated: rated && { ratings: rated.ratings } }}
        checkout={store.checkout}
        cashbacks={store.cashbacks}
        sizes={PHOTO_SIZES}
        thumb={THUMB}
        labels={{ tiers: global.lp_tiers_title || 'Escolha seu kit', units: '{count} unidades', lowStock_one: 'Só resta {count} unidade', lowStock_other: 'Só restam {count} unidades' }}
      >
        {discount(product)}
        <Checks items={bulletsOf(product.description)} className="checks pp-benefits" />
        {settings.show_tiers !== false && tiers.length > 0 && <QtyOne label="1 unidade" note={unitNote(product)} />}
        <Assurance items={trust} store={store} payments />
      </LandingOffer>
    </div>
  )
}
