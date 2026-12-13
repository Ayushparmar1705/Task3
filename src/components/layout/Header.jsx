import { useEffect, useRef, useState } from 'react'
import Container from '../ui/Container.jsx'
import { CloseIcon, HamburgerIcon } from '../ui/Icons.jsx'

const NAV_LINKS = [
  { route: 'home', href: '/', label: 'Home', editable: 'shared-header-nav-home' },
  { route: 'features', href: '/features/', label: 'Features', editable: 'shared-header-nav-features' },
  { route: 'about', href: '/about/', label: 'About', editable: 'shared-header-nav-about' },
  { route: 'pricing', href: '/pricing/', label: 'Pricing', editable: 'shared-header-nav-pricing' },
  { route: 'support', href: '/support/', label: 'Support', editable: 'shared-header-nav-support' },
]

export default function Header({ currentRoute = 'home', onNavigate }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const navRef = useRef(null)
  const toggleRef = useRef(null)

  useEffect(() => {
    if (!menuOpen) return undefined

    function onKeyDown(event) {
      if (event.key === 'Escape') {
        setMenuOpen(false)
        toggleRef.current?.focus()
      }
    }

    function onPointerDown(event) {
      if (navRef.current && !navRef.current.contains(event.target)) {
        setMenuOpen(false)
      }
    }

    document.addEventListener('keydown', onKeyDown)
    document.addEventListener('pointerdown', onPointerDown)
    return () => {
      document.removeEventListener('keydown', onKeyDown)
      document.removeEventListener('pointerdown', onPointerDown)
    }
  }, [menuOpen])

  function closeMenu() {
    setMenuOpen(false)
  }

  function handleRouteClick(event, path) {
    closeMenu()
    if (onNavigate) {
      onNavigate(event, path)
    }
  }

  return (
    <header
      id="section"
      className="fixed inset-[0_auto_auto_auto] z-[100] flex min-h-[64px] w-full items-center justify-center bg-[var(--color-navbar)] py-[10px] backdrop-blur-[60px] max-[575px]:bg-[var(--color-navbar-mobile)] max-[575px]:backdrop-blur-none"
      data-section-id="shared-header"
    >
      <Container>
        <div className="flex w-full flex-row items-center justify-between max-[575px]:static">
          <a
            className="relative z-[202] inline-flex h-[32px] items-center gap-[16.5px] no-underline"
            href="/"
            onClick={(event) => handleRouteClick(event, '/')}
          >
            <img
              data-editable="shared-header-logo"
              className="block h-[32px] w-[32px] shrink-0"
              src="/assets/brand/brand-mark-header.svg"
              alt=""
            />
            <span
              data-editable="shared-header-brand-name"
              className="font-[family-name:var(--font-body)] text-[18px] leading-none font-medium tracking-[-0.02em] text-[var(--color-text)]"
            >
              Glowingly
            </span>
          </a>

          <nav ref={navRef} className="relative z-[21] max-[575px]:static" aria-label="Main navigation">
            <ul
              id="header-nav-menu"
              className={`m-0 flex list-none flex-row gap-[48px] p-0 max-[575px]:absolute max-[575px]:inset-[0_auto_auto_0%] max-[575px]:z-[201] max-[575px]:min-h-[460px] max-[575px]:w-full max-[575px]:flex-col max-[575px]:items-center max-[575px]:justify-start max-[575px]:gap-[32px] max-[575px]:bg-[var(--color-navbar-mobile)] max-[575px]:pt-[130px] max-[575px]:backdrop-blur-[60px] ${
                menuOpen ? 'max-[575px]:flex' : 'max-[575px]:hidden'
              }`}
            >
              {NAV_LINKS.map((item) => (
                <li key={item.route}>
                  <a
                    href={item.href}
                    className="text-p2-regular inline-block text-[var(--color-text-muted)] no-underline opacity-60 transition-opacity duration-300 ease-in-out hover:text-[var(--color-text)] hover:opacity-100 focus-visible:text-[var(--color-text)] focus-visible:opacity-100 max-[575px]:text-[16px]!"
                    data-editable={item.editable}
                    aria-current={currentRoute === item.route ? 'page' : undefined}
                    onClick={(event) => handleRouteClick(event, item.href)}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>

            <button
              ref={toggleRef}
              type="button"
              className="relative z-[202] hidden h-[24px] w-[24px] cursor-pointer items-center justify-center border-0 bg-transparent p-0 max-[575px]:flex"
              aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={menuOpen}
              aria-controls="header-nav-menu"
              onClick={() => setMenuOpen((prev) => !prev)}
            >
              {menuOpen ? (
                <CloseIcon className="block h-full w-full" />
              ) : (
                <HamburgerIcon className="block h-full w-full" />
              )}
            </button>
          </nav>
        </div>
      </Container>
      <div
        className="pointer-events-none absolute inset-0 z-[20] hidden h-full w-full bg-[var(--color-navbar)] backdrop-blur-[60px] max-[575px]:block"
        aria-hidden="true"
      />
    </header>
  )
}
