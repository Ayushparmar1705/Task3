import SupportFaqSection from '../components/sections/support/SupportFaqSection.jsx'
import SupportHeroAndContactSection from '../components/sections/support/SupportHeroAndContactSection.jsx'

export default function SupportPage({ onNavigate }) {
  return (
    <div
      className="taptix-page bg-[var(--color-background)] text-[var(--color-text)] max-[575px]:overflow-clip"
      data-page-id="support"
    >
      <SupportHeroAndContactSection onNavigate={onNavigate} />
      <SupportFaqSection />
    </div>
  )
}
