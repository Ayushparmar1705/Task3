import Container from '../../ui/Container.jsx'
import { DownArrowIcon, GradientDotIcon, StarIcon } from '../../ui/Icons.jsx'

export default function HeroSection({ children }) {
  return (
    <section
      id="hero"
      className="relative z-[1] flex h-auto w-full items-center justify-center overflow-visible pt-[196px] pb-[96px] max-[991px]:pt-[110px] max-[991px]:pb-[72px] max-[575px]:pt-[110px] max-[575px]:pb-[32px]"
      data-page-id="home"
      data-section-id="home-hero"
      data-anim="hero-section"
    >
      <Container className="relative z-[1]">
        <div className="relative z-[0] flex flex-col items-center justify-center gap-y-[77px] overflow-hidden max-[991px]:gap-y-[45px] max-[575px]:gap-y-[24px]">
          <div className="flex items-center justify-center gap-x-[24px]">
            <img
              data-editable="home-hero-logo"
              data-anim="hero-logo"
              className="block h-[48px] w-[48px] shrink-0 overflow-hidden rounded-[25%] border-[0.333px] border-[var(--color-border-icon)]"
              src="/assets/brand/brand-mark.svg"
              alt="Glowingly"
            />
            <span
              data-editable="home-hero-brand-name"
              data-anim="hero-brand"
              className="text-h2 m-0 leading-[1.2em]! font-medium text-[var(--color-text)]"
            >
              Glowingly
            </span>
          </div>

          <h1
            className="text-display text-gradient-hero m-0 text-center leading-[1em]! max-[991px]:max-w-[600px] max-[991px]:tracking-[-4px]! max-[575px]:max-w-[500px] max-[575px]:tracking-[-3px]!"
            data-editable="home-hero-title"
          >
            Make Every Day Shine!
          </h1>

          <div
            className="pointer-events-none absolute inset-[auto_auto_0_auto] h-[100px] w-1/2 max-w-[460px] bg-[linear-gradient(180deg,var(--color-background-transparent)_0%,var(--color-background)_100%)] max-[991px]:max-h-[60px] max-[575px]:max-h-[25px]"
            aria-hidden="true"
          />
        </div>

        <div className="relative z-[0] mt-[77px] flex justify-between max-[991px]:mt-[68px] max-[991px]:flex-col max-[991px]:items-start max-[991px]:gap-y-[48px] max-[575px]:mt-[40px] max-[575px]:items-center max-[575px]:gap-y-[16px] max-[575px]:text-center">
          <div
            className="flex h-[147px] w-[202px] flex-col items-start gap-y-0 max-[575px]:flex-row max-[575px]:items-center max-[575px]:gap-[20px]"
            data-anim="hero-stats"
          >
            <div className="mb-[8px] flex items-center gap-x-[8px] max-[575px]:mb-0 max-[575px]:gap-x-[6px]">
              <span className="text-h4 text-[var(--color-text)]" data-editable="home-hero-rating">
                4.8
              </span>
              <StarIcon className="h-[20px] w-[20px] shrink-0" />
            </div>
            <div className="flex items-center gap-x-[14px] max-[575px]:gap-x-[8px]">
              <span
                className="text-h1 leading-[1em]! text-[var(--color-heading-accent)] max-[575px]:tracking-[-1px]!"
                data-editable="home-hero-downloads-value"
              >
                1.3M
              </span>
              <DownArrowIcon className="h-auto w-[40px] shrink-0 max-[575px]:w-[20px]" />
            </div>
            <p
              className="text-h4 m-0 font-semibold! tracking-[-1px]! text-[var(--color-text)] max-[575px]:hidden"
              data-editable="home-hero-downloads-label"
            >
              Downloads
            </p>
          </div>

          <div
            className="relative z-[1] flex max-w-[308px] flex-col items-start gap-y-[18px] max-[575px]:max-w-[290px] max-[575px]:items-center max-[575px]:justify-center max-[575px]:gap-y-[4px]"
            data-anim="hero-benefit"
          >
            <div className="flex items-center gap-x-[10px]">
              <GradientDotIcon className="h-[19px] w-[19px] shrink-0 max-[991px]:h-[14px] max-[991px]:w-[14px]" />
              <p
                className="text-h4 m-0 font-semibold! tracking-[-1px]! text-[var(--color-text)]"
                data-editable="home-hero-benefit-title"
              >
                What’s The Benefit?
              </p>
            </div>
            <p
              className="text-p1-medium m-0 text-[var(--color-paragraph)]"
              data-editable="home-hero-benefit-description"
            >
              Glowingly helps you stay on track with your daily self-care routine making it easier.
            </p>
          </div>

          <div
            className="pointer-events-none absolute inset-[auto_260px_-150px_auto] z-[0] h-[254px] w-[254px] bg-[var(--color-accent-orange)] blur-[100px] max-[575px]:h-[120px] max-[575px]:w-[120px]"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute inset-[auto_auto_-200px_300px] z-[0] h-[254px] w-[254px] bg-[var(--color-accent-pink)] blur-[100px] max-[575px]:h-[120px] max-[575px]:w-[120px]"
            aria-hidden="true"
          />
        </div>

        {children}
      </Container>

      <div
        className="pointer-events-none absolute inset-[0_auto_auto_auto] flex h-screen w-full max-w-[960px] justify-between"
        aria-hidden="true"
      >
        {[0, 1, 2, 3, 4].map((index) => (
          <div
            key={index}
            className="h-full w-[1px] bg-[linear-gradient(359deg,var(--color-grid-bottom)_0%,var(--color-grid-top)_100%)]"
          />
        ))}
      </div>
    </section>
  )
}
