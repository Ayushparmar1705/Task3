import { useEffect } from 'react'
import Header from '../components/layout/Header.jsx'
import Footer from '../components/layout/Footer.jsx'
import { initFooterAnimations } from '../utils/animations.js'

export default function SiteLayout({ children, currentRoute = 'home', onNavigate }) {
  useEffect(() => initFooterAnimations(), [currentRoute])

  return (
    <div className="min-h-screen bg-[var(--color-background)] text-[var(--color-text)]">
      <Header currentRoute={currentRoute} onNavigate={onNavigate} />
      <main id="main-content">{children}</main>
      <Footer onNavigate={onNavigate} />
    </div>
  )
}
