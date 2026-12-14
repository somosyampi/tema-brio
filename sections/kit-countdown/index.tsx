import { LandingCountdown } from '@useyampi/store-components/landing-countdown'
import type { Props } from '../../src/shared'

export default function KitCountdown({ settings, model }: Props) {
  return (
    model.page === 'landing' && (
      <div className="kit-countdown" data-style={model.settings.lp_countdown || 'blocks'}>
        <LandingCountdown settings={settings} />
      </div>
    )
  )
}
