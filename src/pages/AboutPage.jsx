import { useEffect } from 'react'
import AboutHeroSection from '../components/sections/about/AboutHeroSection.jsx'
import AboutMissionStorySection from '../components/sections/about/AboutMissionStorySection.jsx'
import AboutValuesSection from '../components/sections/about/AboutValuesSection.jsx'
import AboutPartnersSection from '../components/sections/about/AboutPartnersSection.jsx'
import AboutFaqSection from '../components/sections/about/AboutFaqSection.jsx'
import { initAboutAnimations } from '../utils/animations.js'

export default function AboutPage() {
  useEffect(() => initAboutAnimations(), [])

  return (
    <div
      className="bg-[var(--color-background)] text-[var(--color-text)] max-[575px]:overflow-clip"
      data-page-id="about"
    >
      <AboutHeroSection />
      <AboutMissionStorySection />
      <AboutValuesSection />
      <AboutPartnersSection />
      <AboutFaqSection />
    </div>
  )
}
