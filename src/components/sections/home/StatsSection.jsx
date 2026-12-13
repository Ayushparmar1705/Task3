import Button from '../../ui/Button.jsx'
import Container from '../../ui/Container.jsx'

const STAT_CARD_CLASS =
  'flex min-h-[250px] w-full max-w-[320px] flex-col items-start gap-y-[15px] overflow-hidden rounded-[24px] bg-[var(--color-surface-glass)] p-[32px] max-[991px]:min-h-[164px] max-[991px]:max-w-[186px] max-[991px]:p-[20px] max-[575px]:max-w-none max-[575px]:p-[12px]'

export default function StatsSection() {
  return (
    <section
      id="more-features"
      className="m-0 pt-0 pb-[96px] max-[991px]:pt-0 max-[991px]:pb-[96px] max-[575px]:py-[48px]"
      data-page-id="home"
      data-section-id="home-stats"
      data-anim="stats-section"
    >
      <Container>
        <div className="flex flex-col gap-y-[6px] overflow-hidden pt-[100px] max-[991px]:pt-0">
          <div className="flex items-center justify-center max-[575px]:flex-col max-[575px]:gap-y-[8px]">
            <div
              className="flex -translate-x-[40%] items-center justify-center gap-x-[8px] will-change-transform max-[991px]:translate-x-0 max-[575px]:w-full"
              data-anim="stats-top-track"
            >
              <div className={STAT_CARD_CLASS}>
                <p
                  className="text-numbers m-0 text-[var(--color-heading-accent)]"
                  data-editable="home-stat-one-value"
                >
                  95%
                </p>
                <p
                  className="text-p2-medium m-0 text-[var(--color-paragraph)]"
                  data-editable="home-stat-one-label"
                >
                  Users say they feel more balanced after 7 days
                </p>
              </div>
              <div
                className={`${STAT_CARD_CLASS} max-[575px]:px-[16px] max-[575px]:py-[12px]`}
              >
                <p
                  className="text-numbers m-0 text-[var(--color-heading-accent)]"
                  data-editable="home-stat-two-value"
                >
                  5x
                </p>
                <p
                  className="text-p2-medium m-0 text-[var(--color-paragraph)]"
                  data-editable="home-stat-two-label"
                >
                  More consistency in habits after one week
                </p>
              </div>
            </div>
          </div>

          <div className="flex items-start gap-x-[8px] max-[991px]:justify-center max-[575px]:grid max-[575px]:grid-cols-2 max-[575px]:grid-rows-[minmax(75px,1fr)] max-[575px]:items-center max-[575px]:justify-items-center max-[575px]:gap-y-[16px]">
            <div className={STAT_CARD_CLASS}>
              <p
                className="text-numbers m-0 text-[var(--color-heading-accent)]"
                data-editable="home-stat-three-value"
              >
                1.2M+
              </p>
              <p
                className="text-p2-medium m-0 text-[var(--color-paragraph)]"
                data-editable="home-stat-three-label"
              >
                Self-care tasks completed with Glowingly
              </p>
            </div>

            <div className={`${STAT_CARD_CLASS} gap-y-0!`}>
              <p
                className="text-numbers m-0 text-[var(--color-heading-accent)]"
                data-editable="home-stat-four-value"
              >
                35+
              </p>
              <h3
                className="text-h2 mt-0 mb-[15px] flex items-center justify-center leading-[1em]! text-[var(--color-heading-accent)] max-[991px]:tracking-[-1px]!"
                data-editable="home-stat-four-unit"
              >
                countries
              </h3>
              <p
                className="text-p2-medium m-0 text-[var(--color-paragraph)]"
                data-editable="home-stat-four-label"
              >
                People glowing up around the world
              </p>
            </div>

            <div className="relative flex h-[330px] w-full min-w-[297px] max-w-[384px] flex-col items-start justify-start overflow-visible max-[991px]:h-[220px] max-[991px]:min-w-0 max-[991px]:max-w-[254px] max-[575px]:col-span-2 max-[575px]:m-0">
              <div
                className="absolute flex h-auto w-full max-w-[402px] -translate-y-[40%] items-start justify-center overflow-visible rounded-[72px] bg-[var(--color-black)] p-[8px] will-change-transform [box-shadow:var(--shadow-phone-frame)] max-[991px]:max-w-none max-[991px]:translate-y-0 max-[991px]:rounded-[44px] max-[991px]:p-[5px]"
                data-anim="stats-phone-frame"
              >
                <div className="h-full w-full overflow-hidden rounded-[64px] bg-[linear-gradient(180deg,var(--color-phone-screen-top)_0%,var(--color-phone-screen-bottom)_100%)] max-[991px]:rounded-[39px]">
                  <img
                    data-editable="home-stats-phone-image"
                    className="block aspect-[386/800] h-auto w-full max-w-full"
                    src="/assets/features/hero-phone.webp"
                    alt="Glowingly mobile phone interface"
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
        </div>

        <div className="flex w-full items-center justify-center">
          <Button href="/about/">
            <span
              className="font-[family-name:var(--font-body)] text-[18px] leading-[1.4em] font-semibold"
              data-editable="home-stats-cta"
            >
              Learn More
            </span>
          </Button>
        </div>
      </Container>
    </section>
  )
}
