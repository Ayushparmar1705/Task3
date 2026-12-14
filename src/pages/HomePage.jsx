import { useLayoutEffect } from 'react'
import HeroSection from '../components/sections/home/HeroSection.jsx'
import HowItWorksSection from '../components/sections/home/HowItWorksSection.jsx'
import FeaturesSection from '../components/sections/home/FeaturesSection.jsx'
import StatsSection from '../components/sections/home/StatsSection.jsx'
import TestimonialsSection from '../components/sections/home/TestimonialsSection.jsx'
import MoreFeaturesSection from '../components/sections/home/MoreFeaturesSection.jsx'
import { initHomeAnimations } from '../utils/animations.js'

export default function HomePage() {
  useLayoutEffect(() => initHomeAnimations(), [])

  return (
    <div className="overflow-clip" data-page-id="home">
      <HeroSection>
        <HowItWorksSection />
      </HeroSection>
      <FeaturesSection />
      <StatsSection />
      <TestimonialsSection />
      <MoreFeaturesSection />
    </div>
  )
}
