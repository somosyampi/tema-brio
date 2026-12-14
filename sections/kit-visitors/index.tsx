import { LandingVisitors } from '@useyampi/store-components/landing-visitors'
import type { Props } from '../../src/shared'

export default function KitVisitors({ settings, model }: Props) {
  return (
    model.page === 'landing' && (
      <div className="kit-visitors wrap">
        <LandingVisitors settings={settings} />
      </div>
    )
  )
}
