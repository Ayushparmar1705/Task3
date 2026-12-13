const BENTO_CARDS = [
  {
    titleEditable: 'features-page-bento-night-title',
    title: 'Night Mode',
    descEditable: 'features-page-bento-night-desc',
    desc: 'Gentle on your eyes during late-night check-ins.',
    imgEditable: 'features-page-bento-night-img',
    src: '/assets/home/more-night-mode.webp',
    alt: 'Night mode preview',
    width: 1150,
    height: 524,
  },
  {
    titleEditable: 'features-page-bento-smart-title',
    title: 'Smart Task & Reminder',
    descEditable: 'features-page-bento-smart-desc',
    desc: 'Stay organized with AI-powered task management',
    imgEditable: 'features-page-bento-smart-img',
    src: '/assets/home/more-smart-tasks.webp',
    alt: 'Smart task and reminder preview',
    width: 1150,
    height: 524,
  },
  {
    titleEditable: 'features-page-bento-streak-title',
    title: 'Streak Calendar',
    descEditable: 'features-page-bento-streak-desc',
    desc: 'See how consistent you’ve been at a glance.',
    imgEditable: 'features-page-bento-streak-img',
    src: '/assets/home/more-streak-calendar.webp',
    alt: 'Streak calendar preview',
    width: 762,
    height: 380,
  },
  {
    titleEditable: 'features-page-bento-offline-title',
    title: 'Available Offline',
    descEditable: 'features-page-bento-offline-desc',
    desc: 'Use Glowingly even when you’re not connected.',
    imgEditable: 'features-page-bento-offline-img',
    src: '/assets/home/more-offline.webp',
    alt: 'Offline availability preview',
    width: 762,
    height: 380,
  },
]

export default function FeaturesBentoGrid() {
  return (
    <div
      className="grid grid-cols-2 grid-rows-[minmax(75px,1fr)] gap-[18px] max-[991px]:gap-x-[12px] max-[575px]:grid-cols-1 max-[575px]:gap-[8px]"
      data-page-id="features"
      data-section-id="features-highlights"
    >
      {BENTO_CARDS.map((card) => (
        <div
          key={card.titleEditable}
          className="flex h-full w-full flex-col justify-between gap-y-[12px] overflow-hidden rounded-[24px] bg-[var(--color-surface-glass)] p-0 backdrop-blur-[12px] max-[575px]:gap-y-0"
        >
          <div className="flex max-w-[340px] flex-col gap-y-[6px] p-[32px] max-[575px]:p-[24px]">
            <h3
              className="text-card-title m-0 fill-[var(--color-heading-accent)] font-semibold! tracking-[-1px]! text-[var(--color-heading-accent)] max-[991px]:tracking-normal!"
              data-editable={card.titleEditable}
            >
              {card.title}
            </h3>
            <p
              className="text-p2-regular m-0 fill-[var(--color-paragraph)] font-normal! text-[var(--color-paragraph)] max-[575px]:text-[14px]!"
              data-editable={card.descEditable}
            >
              {card.desc}
            </p>
          </div>
          <div className="m-0">
            <img
              data-editable={card.imgEditable}
              className="block h-auto w-full max-w-full"
              src={card.src}
              alt={card.alt}
              width={card.width}
              height={card.height}
            />
          </div>
        </div>
      ))}
    </div>
  )
}
