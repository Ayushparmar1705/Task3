import PricingHeroAndPlansSection from '../components/sections/pricing/PricingHeroAndPlansSection.jsx'
import PricingFaqSection from '../components/sections/pricing/PricingFaqSection.jsx'

export default function PricingPage() {
  return (
    <div
      className="taptix-page bg-[var(--color-background)] text-[var(--color-text)] max-[575px]:overflow-clip"
      data-page-id="pricing"
    >
      <PricingHeroAndPlansSection />
      <PricingFaqSection />
    </div>
  )
}
