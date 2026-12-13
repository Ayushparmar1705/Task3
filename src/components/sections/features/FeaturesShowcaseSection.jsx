import Container from '../../ui/Container.jsx'
import { AlarmClockIcon, CheckCircleIcon, NodesCheckIcon } from '../../ui/Icons.jsx'
import FeaturesBentoGrid from './FeaturesBentoGrid.jsx'

const SHOWCASE_CARDS = [
  {
    key: 'tasks',
    reverse: false,
    Icon: CheckCircleIcon,
    titleEditable: 'features-page-showcase-tasks-title',
    title: 'Simple Daily Tasks',
    descEditable: 'features-page-showcase-tasks-desc',
    desc: 'Pick from simple self-care activities like stretching, hydration, or mindfulness. Do what feels right for you.',
    imgEditable: 'features-page-showcase-tasks-img',
    imgSrc: '/assets/home/screen-greeting-v5.webp',
    imgAlt: 'Simple Daily Tasks interface preview',
    width: 804,
    height: 1748,
    glows: ['pink', 'blue'],
  },
  {
    key: 'progress',
    reverse: true,
    Icon: NodesCheckIcon,
    titleEditable: 'features-page-showcase-progress-title',
    title: 'Visual Progress Tracking',
    descEditable: 'features-page-showcase-progress-desc',
    desc: 'See your progress, streaks, and consistency with satisfying visuals and milestones.',
    imgEditable: 'features-page-showcase-progress-img',
    imgSrc: '/assets/home/screen-progress-v2.webp',
    imgAlt: 'Visual Progress Tracking calendar preview',
    width: 804,
    height: 1748,
    glows: ['pink'],
  },
  {
    key: 'reminders',
    reverse: false,
    Icon: AlarmClockIcon,
    titleEditable: 'features-page-showcase-reminders-title',
    title: 'Smart Reminders',
    descEditable: 'features-page-showcase-reminders-desc',
    desc: 'Choose when you’d like nudges. Stay on track with gentle prompts that never feel pushy.',
    imgEditable: 'features-page-showcase-reminders-img',
    imgSrc: '/assets/features/smart-reminders-v2.webp',
    imgAlt: 'Smart Reminders notification preview',
    width: 502,
    height: 840,
    glows: ['blue', 'pink'],
  },
]

const GLOW_POSITIONS = {
  pink: 'inset-[140px_auto_auto_120px] bg-[var(--color-accent-pink)]',
  blue: 'inset-[auto_38px_99px_auto] bg-[var(--color-accent-blue)]',
}

function ShowcaseCopy({ card }) {
  const IconComponent = card.Icon
  return (
    <div className="flex flex-col items-start justify-center gap-y-[12px] p-[48px] max-[991px]:p-[32px] max-[575px]:m-0 max-[575px]:px-[24px] max-[575px]:pt-[24px] max-[575px]:pb-0">
      <IconComponent className="h-[52px] w-[52px] shrink-0 max-[991px]:h-[32px] max-[991px]:w-[32px]" />
      <h3
        className="text-h3 m-0 fill-[var(--color-heading-accent)] text-[var(--color-heading-accent)]"
        data-editable={card.titleEditable}
      >
        {card.title}
      </h3>
      <div className="mt-[20px] max-[991px]:mt-[12px] max-[575px]:mt-[16px]">
        <p
          className="text-p2-medium m-0 fill-[var(--color-paragraph)] text-[var(--color-paragraph)]"
          data-editable={card.descEditable}
        >
          {card.desc}
        </p>
      </div>
    </div>
  )
}

function ShowcaseMedia({ card }) {
  return (
    <div className="relative z-[1] flex max-h-[450px] max-w-none items-start justify-center overflow-visible px-[48px] pt-[48px] pb-0 max-[575px]:max-h-[264px] max-[575px]:px-[24px] max-[575px]:pt-[48px] max-[575px]:pb-0">
      {card.glows.map((tone) => (
        <div
          key={tone}
          className={`pointer-events-none absolute -z-[1] h-[174px] w-[174px] shrink-0 opacity-50 blur-[75px] ${GLOW_POSITIONS[tone]}`}
          aria-hidden="true"
        />
      ))}
      <div
        className="relative z-[1] w-full max-w-[260px] translate-y-[300px] max-[991px]:max-w-[240px] max-[575px]:max-w-[260px]"
        data-anim="features-showcase-anchor"
      >
        <div
          className="relative flex h-auto w-full max-w-[260px] items-start justify-center overflow-visible rounded-[45px] bg-[var(--color-black)] p-[5px] will-change-transform [box-shadow:var(--shadow-phone-frame)] max-[991px]:max-w-[240px] max-[991px]:rounded-[50px] max-[575px]:max-w-[260px] max-[575px]:rounded-[44px]"
          data-anim="features-showcase-phone"
        >
          <div className="h-full w-full overflow-hidden rounded-[40px] bg-[linear-gradient(180deg,var(--color-phone-screen-top)_0%,var(--color-phone-screen-bottom)_100%)] max-[991px]:rounded-[45px] max-[575px]:rounded-[40px]">
            <img
              data-editable={card.imgEditable}
              className="block h-auto w-full max-w-full"
              src={card.imgSrc}
              alt={card.imgAlt}
              width={card.width}
              height={card.height}
            />
          </div>
          <div
            className="absolute inset-[16px_auto_auto_auto] h-[18px] w-[18px] rounded-[27px] bg-[var(--color-black)] max-[991px]:h-[11px] max-[991px]:w-[11px]"
            aria-hidden="true"
          />
        </div>
      </div>
    </div>
  )
}

export default function FeaturesShowcaseSection() {
  return (
    <section
      className="m-0 py-[96px] max-[991px]:py-[72px] max-[575px]:py-[48px]"
      data-page-id="features"
      data-section-id="features-showcase"
    >
      <Container>
        <div className="flex flex-col gap-y-[18px] overflow-hidden rounded-[24px] max-[991px]:gap-y-[12px]">
          {SHOWCASE_CARDS.map((card) => (
            <div
              key={card.key}
              className={`grid grid-cols-2 grid-rows-[minmax(75px,1fr)] gap-[16px] overflow-hidden rounded-[24px] bg-[var(--color-surface-glass)] max-[575px]:flex max-[575px]:gap-y-0 ${
                card.reverse ? 'max-[575px]:flex-col-reverse' : 'max-[575px]:flex-col'
              }`}
            >
              {card.reverse ? (
                <>
                  <ShowcaseMedia card={card} />
                  <ShowcaseCopy card={card} />
                </>
              ) : (
                <>
                  <ShowcaseCopy card={card} />
                  <ShowcaseMedia card={card} />
                </>
              )}
            </div>
          ))}

          <FeaturesBentoGrid />
        </div>
      </Container>
    </section>
  )
}
