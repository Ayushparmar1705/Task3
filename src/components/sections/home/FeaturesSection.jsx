import Button from '../../ui/Button.jsx'
import Container from '../../ui/Container.jsx'
import { CheckCircleIcon } from '../../ui/Icons.jsx'

const FEATURE_CARDS = [
  {
    imageEditable: 'home-feature-one-image',
    imageSrc: '/assets/home/phone-features.webp',
    imageAlt: 'Simple daily tasks card interface',
    titleEditable: 'home-feature-one-title',
    copyEditable: 'home-feature-one-copy',
  },
  {
    imageEditable: 'home-feature-two-image',
    imageSrc: '/assets/home/phone-stats.webp',
    imageAlt: 'Weekly progress chart interface',
    titleEditable: 'home-feature-two-title',
    copyEditable: 'home-feature-two-copy',
  },
  {
    imageEditable: 'home-feature-three-image',
    imageSrc: '/assets/home/phone-showcase.webp',
    imageAlt: 'Journal notification mockup',
    titleEditable: 'home-feature-three-title',
    copyEditable: 'home-feature-three-copy',
  },
]

export default function FeaturesSection() {
  return (
    <section
      id="key-features"
      className="m-0 py-[96px] max-[991px]:py-[72px] max-[575px]:py-[48px]"
      data-page-id="home"
      data-section-id="home-key-features"
    >
      <Container>
        <div className="relative z-[1] mx-auto mb-[64px] flex max-w-[640px] flex-col items-center justify-center gap-y-[32px] text-center max-[991px]:mb-[60px] max-[575px]:mb-[40px] max-[575px]:max-w-[400px]">
          <div className="flex items-center justify-center gap-[10px] rounded-[100px] border border-[var(--color-border-card)] bg-[linear-gradient(96deg,var(--color-badge-blue)_7.9%,var(--color-badge-peach)_50.19%,var(--color-badge-pink)_92.7%)] px-[16px] py-[6px] text-[var(--color-text)] max-[575px]:text-[14px]">
            <p className="text-p2-semibold m-0" data-editable="home-features-badge">
              Key Features
            </p>
          </div>
          <h2
            className="text-h1 text-gradient m-0 text-center leading-[1em]! max-[991px]:max-w-[600px] max-[991px]:tracking-[-4px]! max-[575px]:max-w-[500px] max-[575px]:tracking-[-3px]!"
            data-editable="home-features-title"
          >
            Why You’ll Love Glowingly
          </h2>

          <div
            className="pointer-events-none absolute -z-[1] h-[256px] w-[354px]"
            aria-hidden="true"
          >
            <div className="absolute inset-[0%_auto_auto_0%] h-[174px] w-[174px] bg-[var(--color-accent-pink)] opacity-50 blur-[100px] max-[575px]:h-[100px] max-[575px]:w-[100px]" />
            <div className="absolute inset-[30%_0%_auto_auto] h-[174px] w-[174px] bg-[var(--color-accent-pink)] opacity-50 blur-[100px] max-[991px]:h-[118px] max-[991px]:w-[118px] max-[575px]:h-[100px] max-[575px]:w-[100px]" />
            <div className="absolute inset-[0%_0%_auto_auto] h-[174px] w-[174px] bg-[var(--color-accent-blue)] opacity-50 blur-[100px] max-[991px]:h-[118px] max-[991px]:w-[118px] max-[575px]:h-[100px] max-[575px]:w-[100px]" />
            <div className="absolute inset-[0%_auto_auto_35%] h-[174px] w-[174px] bg-[var(--color-accent-peach)] opacity-50 blur-[100px] max-[991px]:h-[118px] max-[991px]:w-[118px] max-[575px]:h-[100px] max-[575px]:w-[100px]" />
          </div>
        </div>

        <div
          className="relative z-[1] flex flex-col items-center justify-center gap-[10px]"
          data-anim="features-stack"
        >
          {FEATURE_CARDS.map((card) => (
            <div
              key={card.imageEditable}
              className="features-stack-item m-0 flex w-full will-change-[transform,opacity,filter] max-[575px]:max-w-[360px]"
            >
              <article className="flex h-[40vh] min-h-[472px] w-full rounded-[24px] bg-[var(--color-surface)] px-[48px] py-[42px] max-[991px]:min-h-0 max-[991px]:px-[32px] max-[991px]:py-[42px] max-[575px]:h-auto max-[575px]:rounded-[20px] max-[575px]:px-[24px] max-[575px]:py-[28px]">
                <div className="grid w-full grid-cols-2 grid-rows-[minmax(75px,1fr)] gap-x-[120px] gap-y-[16px] max-[991px]:gap-x-[54px] max-[575px]:grid-cols-1 max-[575px]:gap-x-[40px] max-[575px]:gap-y-[32px]">
                  <div className="h-full w-full">
                    <img
                      data-editable={card.imageEditable}
                      className="aspect-[472/388] h-full max-h-[388px] w-full max-w-full rounded-[24px] object-cover object-center max-[575px]:aspect-[302/286] max-[575px]:rounded-[12px]"
                      src={card.imageSrc}
                      alt={card.imageAlt}
                    />
                  </div>
                  <div className="flex flex-col items-start justify-center gap-y-[12px] max-[991px]:gap-y-[8px]">
                    <CheckCircleIcon className="h-[52px] w-[52px] shrink-0 max-[991px]:h-[32px] max-[991px]:w-[32px]" />
                    <h3
                      className="text-h3 m-0 text-[var(--color-heading-accent)]"
                      data-editable={card.titleEditable}
                    >
                      Simple Daily Tasks
                    </h3>
                    <div className="mt-[20px] max-[991px]:mt-[12px] max-[575px]:mt-[16px]">
                      <p
                        className="text-p2-medium m-0 text-[var(--color-paragraph)]"
                        data-editable={card.copyEditable}
                      >
                        Pick from simple self-care activities like stretching, hydration, or
                        mindfulness. Do what feels right for you.
                      </p>
                    </div>
                  </div>
                </div>
              </article>
            </div>
          ))}
        </div>

        <div className="mt-[40px] flex w-full items-center justify-center max-[991px]:mt-[48px] max-[575px]:mt-0 max-[575px]:py-[48px]">
          <Button href="/features/">
            <span
              className="font-[family-name:var(--font-body)] text-[18px] leading-[1.4em] font-semibold"
              data-editable="home-features-cta"
            >
              See More Features
            </span>
          </Button>
        </div>
      </Container>
    </section>
  )
}
