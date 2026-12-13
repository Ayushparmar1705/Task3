import { AppstoreIcon, PlaystoreIcon } from '../ui/Icons.jsx'

const STORE_PILL_CLASS =
  'flex cursor-pointer items-center gap-x-[16px] rounded-[100px] border border-[var(--color-border-subtle)] bg-[var(--color-surface-glass-strong)] fill-[var(--color-text)] px-[23px] py-[19px] font-[family-name:var(--font-body)] text-[18px] leading-[1em] font-semibold text-[var(--color-text)] no-underline backdrop-blur-[12px] transition-colors duration-300 ease-in-out hover:bg-[var(--color-surface-glass-hover)] hover:fill-[var(--color-text)] hover:text-[var(--color-text)] max-[991px]:min-h-[48px] max-[991px]:gap-x-[12px] max-[991px]:px-[16px] max-[991px]:py-[14px] max-[991px]:text-[14px] max-[575px]:w-full max-[575px]:justify-center'

const FOOTER_LINK_CLASS =
  'text-p1-medium pointer-events-auto text-[var(--color-paragraph)] no-underline transition-colors duration-200 hover:text-[var(--color-heading-accent)]'

const FOOTER_LINKS = [
  { href: '/features/', label: 'Features', editable: 'shared-footer-link-features', route: true },
  { href: '/pricing/', label: 'Pricing', editable: 'shared-footer-link-pricing', route: true },
  { href: '/support/', label: 'Support', editable: 'shared-footer-link-support', route: true },
  { href: '/testimonials/', label: 'Feedbacks', editable: 'shared-footer-link-feedbacks', route: false },
  { href: '#', label: 'Community', editable: 'shared-footer-link-community', route: false },
]

export default function Footer({ onNavigate }) {
  return (
    <footer
      id="footer"
      className="static flex h-auto w-full flex-col items-center justify-center overflow-x-clip overflow-y-visible bg-[var(--color-background)]"
      data-section-id="shared-footer"
    >
      <div
        className="pointer-events-auto fixed inset-[auto_auto_20px_auto] z-[1001] mt-[24px] flex gap-x-[8px] px-[20px] will-change-transform max-[575px]:mt-[32px] max-[575px]:w-full max-[575px]:max-w-[340px] max-[575px]:items-center max-[575px]:justify-center"
        data-anim="footer-dock"
      >
        <a className={STORE_PILL_CLASS} href="#">
          <PlaystoreIcon className="h-[24px] w-[24px] shrink-0 max-[991px]:h-[18px] max-[991px]:w-[18px]" />
          <span className="text-p1-semibold" data-editable="shared-footer-playstore-label">
            Playstore
          </span>
        </a>
        <a className={STORE_PILL_CLASS} href="#">
          <AppstoreIcon className="h-[24px] w-[24px] shrink-0 max-[991px]:h-[18px] max-[991px]:w-[18px]" />
          <span className="text-p1-semibold" data-editable="shared-footer-appstore-label">
            Appstore
          </span>
        </a>
      </div>

      <div
        className="pointer-events-none relative z-[1] flex w-full flex-col items-center justify-center gap-x-[8px] overflow-visible px-[20px] pb-[32px] max-[575px]:overflow-hidden"
        data-anim="footer-inner"
      >
        <div
          className="pointer-events-none absolute inset-[auto_auto_100px_auto] h-[40px] w-[40px]"
          data-anim="footer-trigger"
          aria-hidden="true"
        />

        <img
          data-editable="shared-footer-logo"
          data-anim="footer-logo"
          className="pointer-events-none block h-[119px] w-[119px] overflow-hidden rounded-[29.75px] border-[0.333px] border-[var(--color-border-icon)] [box-shadow:var(--shadow-footer-logo)] max-[991px]:h-[64px] max-[991px]:w-[64px] max-[991px]:rounded-[16px] max-[575px]:rounded-[20px]"
          src="/assets/brand/brand-mark.svg"
          alt="Glowingly"
        />

        <h2
          className="text-h2 text-gradient pointer-events-none mt-[64px] mb-0 leading-[1.2em]! max-[991px]:mt-[32px] max-[575px]:mt-[24px] max-[575px]:tracking-[-1px]!"
          data-anim="footer-title"
          data-editable="shared-footer-cta-title"
        >
          Give it a try!
        </h2>

        <div
          className="mt-[184px] mb-[23px] flex items-center gap-x-[32px] max-[991px]:mt-[128px] max-[575px]:mt-[128px] max-[575px]:mb-[48px] max-[575px]:max-w-[250px] max-[575px]:flex-wrap max-[575px]:justify-center max-[575px]:gap-[12px]"
          data-anim="footer-links"
        >
          {FOOTER_LINKS.map((link) => (
            <a
              key={link.editable}
              className={FOOTER_LINK_CLASS}
              href={link.href}
              onClick={link.route ? (event) => onNavigate?.(event, link.href) : undefined}
            >
              <span data-editable={link.editable}>{link.label}</span>
            </a>
          ))}
        </div>

        <div className="pointer-events-none flex items-center gap-x-[12px] max-[575px]:flex-col max-[575px]:justify-center max-[575px]:gap-x-[6px]">
          <p
            className="text-p2-medium m-0 text-[var(--color-text-soft)] max-[575px]:text-[12px]!"
            data-editable="shared-footer-copyright"
          >
            ©2026 All rights reserved by Glowingly
          </p>
          <div
            className="h-[4px] w-[4px] min-w-[4px] rounded-[10px] bg-[var(--color-text-soft)] max-[575px]:hidden"
            aria-hidden="true"
          />
          <a
            className="text-p2-medium pointer-events-auto text-[var(--color-paragraph)] no-underline transition-colors duration-200 hover:text-[var(--color-heading-accent)]"
            href="/terms-service/"
            onClick={(event) => onNavigate?.(event, '/terms-service/')}
          >
            <span data-editable="shared-footer-terms">Terms of Service</span>
          </a>
        </div>

        <div
          className="pointer-events-none absolute inset-[200px_auto_auto_auto] -z-[1] h-[215px] w-[285px] max-[991px]:inset-[120px_auto_auto_auto] max-[991px]:opacity-80 max-[575px]:inset-[220px_auto_auto_auto] max-[575px]:-z-[2]"
          aria-hidden="true"
        >
          <div
            className="absolute inset-[0%_auto_auto_0%] h-[130px] w-[130px] bg-[var(--color-accent-peach)] opacity-70 blur-[65px]"
            data-anim="footer-glow-left"
          />
          <div
            className="absolute inset-[auto_auto_0_50px] h-[130px] w-[130px] bg-[var(--color-accent-blue)] opacity-70 blur-[65px]"
            data-anim="footer-glow-center"
          />
          <div
            className="absolute inset-[0%_0%_auto_auto] h-[130px] w-[130px] bg-[var(--color-accent-pink)] opacity-70 blur-[65px]"
            data-anim="footer-glow-right"
          />
        </div>
      </div>
    </footer>
  )
}
