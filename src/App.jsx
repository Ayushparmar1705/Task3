import { useEffect, useState } from 'react'
import SiteLayout from './layouts/SiteLayout.jsx'
import HomePage from './pages/HomePage.jsx'
import FeaturesPage from './pages/FeaturesPage.jsx'
import AboutPage from './pages/AboutPage.jsx'
import PricingPage from './pages/PricingPage.jsx'
import SupportPage from './pages/SupportPage.jsx'
import TermsPage from './pages/TermsPage.jsx'
import FeedbackPage from './pages/FeedbackPage.jsx'

function resolveRoute(pathname) {
  const normalized = pathname.replace(/\/+$/, '') || '/'
  if (normalized === '/features') return 'features'
  if (normalized === '/about') return 'about'
  if (normalized === '/pricing') return 'pricing'
  if (normalized === '/support') return 'support'
  if (normalized === '/terms-service') return 'terms'
  if (normalized === '/testimonials') return 'feedback'
  return 'home'
}

const PAGE_TITLES = {
  home: 'Lumora',
  feedback: 'Feedback – Lumora',
  features: 'Features – Lumora',
  about: 'About – Lumora',
  pricing: 'Pricing – Lumora',
  support: 'Support – Lumora',
  terms: 'Terms & Service – Lumora',
}

export default function App() {
  const [route, setRoute] = useState(() => resolveRoute(window.location.pathname))

  useEffect(() => {
    const onPopState = () => {
      setRoute(resolveRoute(window.location.pathname))
    }
    window.addEventListener('popstate', onPopState)
    return () => window.removeEventListener('popstate', onPopState)
  }, [])

  useEffect(() => {
    document.title = PAGE_TITLES[route] || 'Lumora'
  }, [route])

  function handleNavigate(event, targetPath) {
    if (
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey ||
      event.button !== 0
    ) {
      return
    }
    event.preventDefault()
    const nextRoute = resolveRoute(targetPath)
    if (window.location.pathname !== targetPath) {
      window.history.pushState({}, '', targetPath)
    }
    window.scrollTo(0, 0)
    setRoute(nextRoute)
  }

  return (
    <SiteLayout currentRoute={route} onNavigate={handleNavigate}>
      {route === 'features' ? (
        <FeaturesPage />
      ) : route === 'about' ? (
        <AboutPage />
      ) : route === 'pricing' ? (
        <PricingPage />
      ) : route === 'support' ? (
        <SupportPage onNavigate={handleNavigate} />
      ) : route === 'terms' ? (
        <TermsPage />
      ) : route === 'feedback' ? (
        <FeedbackPage />
      ) : (
        <HomePage />
      )}
    </SiteLayout>
  )
}
