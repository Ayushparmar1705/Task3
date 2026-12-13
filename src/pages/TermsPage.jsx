import TermsContentSection from '../components/sections/terms/TermsContentSection.jsx'
import TermsHeroSection from '../components/sections/terms/TermsHeroSection.jsx'

export default function TermsPage() {
  return (
    <div
      className="taptix-page bg-[var(--color-background)] text-[var(--color-text)] max-[575px]:overflow-clip"
      data-page-id="terms"
    >
      <TermsHeroSection />
      <TermsContentSection />
    </div>
  )
}
