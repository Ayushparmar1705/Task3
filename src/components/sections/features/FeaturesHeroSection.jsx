import Container from '../../ui/Container.jsx'

export default function FeaturesHeroSection() {
  return (
    <section
      className="relative z-[1] flex h-auto w-full items-center justify-center overflow-hidden pt-[196px] pb-0 max-[991px]:pt-[110px] max-[575px]:overflow-visible max-[575px]:pt-[110px] max-[575px]:pb-[48px]"
      data-page-id="features"
      data-section-id="features-hero"
    >
      <Container>
        <div className="flex items-end justify-between gap-x-[40px] max-[575px]:flex-col max-[575px]:gap-y-[40px]">
          <div
            className="flex w-1/2 max-w-[516px] flex-col items-start max-[575px]:w-full max-[575px]:max-w-none"
            data-anim="features-hero-copy"
          >
            <div className="relative z-[1] mb-[64px] flex max-w-[640px] flex-col items-start justify-center gap-y-[32px] text-left max-[991px]:mb-[48px] max-[575px]:mb-[24px] max-[575px]:max-w-[400px] max-[575px]:gap-y-[24px]">
              <div className="m-0 flex items-center justify-center gap-[10px] rounded-[100px] border border-[var(--color-border-card)] bg-transparent fill-[var(--color-text)] px-[16px] py-[6px] text-[var(--color-text)]">
                <p
                  className="text-p2-semibold m-0 text-[var(--color-text)] max-[575px]:text-[14px]!"
                  data-editable="features-page-hero-badge"
                >
                  Features
                </p>
              </div>

              <h1
                className="text-h2 text-gradient m-0 text-left leading-[1em]! max-[991px]:max-w-[600px] max-[991px]:text-center! max-[991px]:tracking-[-4px]! max-[575px]:max-w-[500px] max-[575px]:tracking-[-3px]!"
                data-editable="features-page-hero-title"
              >
                A Self-Care App That Feels Like a Breath of Fresh Air
              </h1>

              <div
                className="pointer-events-none absolute inset-[-30%_auto_auto_20%] -z-[1] h-[231.41px] w-[320px] max-[991px]:inset-[auto_auto_auto_20%] max-[991px]:h-[180.79px] max-[991px]:w-[250px]"
                aria-hidden="true"
              >
                <div className="absolute inset-[0%_auto_auto_0%] h-[150px] w-[150px] shrink-0 bg-[var(--color-accent-pink)] opacity-50 blur-[100px] max-[991px]:h-[118px] max-[991px]:w-[118px]" />
                <div className="absolute inset-[30%_0%_auto_auto] h-[150px] w-[150px] shrink-0 bg-[var(--color-accent-pink)] opacity-50 blur-[100px] max-[991px]:h-[118px] max-[991px]:w-[118px]" />
                <div className="absolute inset-[0%_0%_auto_auto] h-[150px] w-[150px] shrink-0 bg-[var(--color-accent-blue)] opacity-50 blur-[100px] max-[991px]:h-[118px] max-[991px]:w-[118px]" />
                <div className="absolute inset-[0%_auto_auto_35%] h-[150px] w-[150px] shrink-0 bg-[var(--color-accent-peach)] opacity-50 blur-[100px] max-[991px]:h-[118px] max-[991px]:w-[118px]" />
              </div>
            </div>

            <p
              className="text-p1-medium m-0 max-w-[371px] fill-[var(--color-paragraph)] text-[var(--color-paragraph)]"
              data-editable="features-page-hero-subtitle"
            >
              Explore how Lumora helps you build calm, consistent habits — one mindful step at a
              time.
            </p>
          </div>

          <div className="relative flex h-[330px] w-full min-w-[297px] max-w-[418px] flex-col items-start justify-start overflow-visible max-[991px]:min-w-[260px] max-[991px]:max-w-[260px] max-[575px]:hidden">
            <div
              className="absolute flex h-auto w-full max-w-[402px] items-start justify-center overflow-visible rounded-[72px] bg-[var(--color-black)] p-[8px] [box-shadow:var(--shadow-phone-frame)] max-[991px]:max-w-none max-[991px]:rounded-[44px] max-[991px]:p-[5px]"
              data-anim="features-hero-phone"
            >
              <div className="h-full w-full overflow-hidden rounded-[64px] bg-[linear-gradient(180deg,var(--color-phone-screen-top)_0%,var(--color-phone-screen-bottom)_100%)] max-[991px]:rounded-[39px]">
                <img
                  data-editable="features-page-hero-phone-img"
                  className="block h-auto w-full max-w-full"
                  src="/assets/features/hero-phone.webp"
                  alt="Lumora mobile app screen"
                  width={804}
                  height={1748}
                />
              </div>
              <div
                className="absolute inset-[16px_auto_auto_auto] h-[18px] w-[18px] rounded-[27px] bg-[var(--color-black)] max-[991px]:h-[11px] max-[991px]:w-[11px]"
                aria-hidden="true"
              />
            </div>
            <div
              className="pointer-events-none absolute inset-[auto_0%_0%_0%] z-[1] h-[100px] w-[110%] -translate-x-[5%] bg-[linear-gradient(180deg,var(--color-background-transparent)_0%,var(--color-background)_65%)]"
              aria-hidden="true"
            />
          </div>
        </div>
      </Container>
    </section>
  )
}
