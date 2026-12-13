import Button from '../../ui/Button.jsx'
import Container from '../../ui/Container.jsx'

const TOP_CARDS = [
  {
    titleEditable: 'home-more-one-title',
    title: 'Night Mode',
    tight: false,
    copyEditable: 'home-more-one-copy',
    copy: 'Gentle on your eyes during late-night check-ins.',
    imageEditable: 'home-more-one-image',
    src: '/assets/home/more-night-mode.webp',
    alt: 'Night Mode preview',
    width: 1150,
    height: 524,
  },
  {
    titleEditable: 'home-more-two-title',
    title: 'Smart Task & Reminder',
    tight: true,
    copyEditable: 'home-more-two-copy',
    copy: 'Stay organized with AI-powered task management',
    imageEditable: 'home-more-two-image',
    src: '/assets/home/more-smart-tasks.webp',
    alt: 'Smart Task & Reminder preview',
    width: 1150,
    height: 524,
  },
]

const BOTTOM_CARDS = [
  {
    titleEditable: 'home-more-three-title',
    title: 'Streak Calendar',
    tight: true,
    copyEditable: 'home-more-three-copy',
    copy: 'See how consistent you’ve been at a glance.',
    imageEditable: 'home-more-three-image',
    src: '/assets/home/more-streak-calendar.webp',
    alt: 'Streak Calendar preview',
    width: 762,
    height: 380,
  },
  {
    titleEditable: 'home-more-four-title',
    title: 'Private and Secure',
    tight: false,
    copyEditable: 'home-more-four-copy',
    copy: 'Your personal data stays yours.',
    imageEditable: 'home-more-four-image',
    src: '/assets/home/more-private-secure.webp',
    alt: 'Private and Secure preview',
    width: 762,
    height: 380,
  },
  {
    titleEditable: 'home-more-five-title',
    title: 'Available Offline',
    tight: true,
    copyEditable: 'home-more-five-copy',
    copy: 'Use Glowingly even when you’re not connected.',
    imageEditable: 'home-more-five-image',
    src: '/assets/home/more-offline.webp',
    alt: 'Available Offline preview',
    width: 762,
    height: 380,
  },
]

function MoreCard({ card }) {
  return (
    <article className="flex h-full w-full flex-col justify-between gap-y-[6px] overflow-hidden rounded-[24px] bg-[var(--color-surface-glass)] p-0 backdrop-blur-[12px] max-[575px]:gap-y-0">
      <div className="flex max-w-[340px] flex-col gap-y-[6px] p-[32px] max-[991px]:p-[24px]">
        <h3
          className={`text-card-title m-0 text-[var(--color-heading-accent)] max-[991px]:tracking-normal! ${
            card.tight ? 'font-semibold! tracking-[-1px]!' : 'font-bold!'
          }`}
          data-editable={card.titleEditable}
        >
          {card.title}
        </h3>
        <p
          className="text-p2-regular m-0 font-normal! text-[var(--color-paragraph)] max-[575px]:text-[14px]!"
          data-editable={card.copyEditable}
        >
          {card.copy}
        </p>
      </div>
      <img
        data-editable={card.imageEditable}
        className="block h-auto w-full max-w-full"
        src={card.src}
        alt={card.alt}
        width={card.width}
        height={card.height}
      />
    </article>
  )
}

export default function MoreFeaturesSection() {
  return (
    <section
      id="added-more"
      className="m-0 py-[96px] max-[991px]:py-[72px] max-[575px]:py-[48px]"
      data-page-id="home"
      data-section-id="home-more-features"
    >
      <Container>
        <h2 className="text-h2 text-gradient m-0 max-w-[300px] text-left leading-[1em]! max-[991px]:max-w-[600px] max-[991px]:text-center! max-[991px]:tracking-[-4px]! max-[575px]:max-w-[500px] max-[575px]:text-center! max-[575px]:tracking-[-3px]!">
          <span data-editable="home-more-title-line-one">We’ve Added</span>
          <br />
          <span data-editable="home-more-title-line-two">Mooore!</span>
        </h2>

        <div className="mt-[68px] mb-[32px] flex flex-col gap-y-[8px]">
          <div className="grid grid-cols-2 grid-rows-[minmax(75px,1fr)] gap-[8px] max-[575px]:grid-cols-1">
            {TOP_CARDS.map((card) => (
              <MoreCard key={card.imageEditable} card={card} />
            ))}
          </div>

          <div className="grid grid-cols-3 grid-rows-[minmax(75px,1fr)] gap-[8px] max-[575px]:grid-cols-1">
            {BOTTOM_CARDS.map((card) => (
              <MoreCard key={card.imageEditable} card={card} />
            ))}
          </div>
        </div>

        <div className="flex w-full items-center justify-center">
          <Button href="/features/">
            <span
              className="font-[family-name:var(--font-body)] text-[18px] leading-[1.4em] font-semibold"
              data-editable="home-more-cta"
            >
              See More Features
            </span>
          </Button>
        </div>
      </Container>
    </section>
  )
}
