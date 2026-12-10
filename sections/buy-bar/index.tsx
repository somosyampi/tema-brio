import { BuyBar } from '../../src/buy-bar'
import { pageProduct, type Props } from '../../src/shared'

export default function BuyBarSection({ settings, store, model }: Props) {
  const product = pageProduct(model)
  return product && <BuyBar product={product} store={store} label={settings.cta_label || 'Comprar agora'} image={settings.show_image !== false} rating={settings.show_rating !== false} />
}
