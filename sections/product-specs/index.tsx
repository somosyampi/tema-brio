import { Specs } from '@useyampi/store-components/specs'
import { Block, Hint, Intro, pageProduct, type Props } from '../../src/shared'

export default function ProductSpecs({ settings, model, preview }: Props) {
  const specifications = pageProduct(model)?.specifications
  if (!specifications) return preview && <Hint>Este produto não tem especificações. A seção aparece nos produtos que têm.</Hint>

  return (
    <Block settings={settings} name="product-specs">
      <div className="specs-layout wrap" data-layout={settings.layout}>
        <Intro settings={settings} />
        <div className="specs-body">
          <Specs html={specifications} />
        </div>
      </div>
    </Block>
  )
}
