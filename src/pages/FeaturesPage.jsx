import { useLayoutEffect } from 'react'
import FeaturesHeroSection from '../components/sections/features/FeaturesHeroSection.jsx'
import FeaturesShowcaseSection from '../components/sections/features/FeaturesShowcaseSection.jsx'
import ReasonsGridSection from '../components/sections/features/ReasonsGridSection.jsx'
import { initFeaturesAnimations } from '../utils/animations.js'

export default function FeaturesPage() {
  // Apply entrance start positions before the first paint, including route visits.
  useLayoutEffect(() => initFeaturesAnimations(), [])

  return (
    <div
      className="overflow-visible bg-[var(--color-background)] text-[var(--color-text)] max-[575px]:overflow-clip"
      data-page-id="features"
    >
      <FeaturesHeroSection />
      <FeaturesShowcaseSection />
      <ReasonsGridSection />
    </div>
  )
}
