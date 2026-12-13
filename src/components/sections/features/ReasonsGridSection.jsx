import Container from '../../ui/Container.jsx'
import {
  AdFreeIcon,
  BoltIcon,
  CloudSyncIcon,
  MindfulHeartIcon,
  PenNibIcon,
  PhoneUpdateIcon,
} from '../../ui/Icons.jsx'

const REASONS = [
  {
    Icon: AdFreeIcon,
    titleEditable: 'features-page-reason-ads-title',
    title: 'Zero Ads Experience',
    defaultStyle: true,
    descEditable: 'features-page-reason-ads-desc',
    desc: 'Enjoy a peaceful, distraction-free app environment.',
  },
  {
    Icon: PenNibIcon,
    titleEditable: 'features-page-reason-design-title',
    title: 'Modern Clean Design',
    defaultStyle: false,
    descEditable: 'features-page-reason-design-desc',
    desc: 'Minimal interface keeps your focus where it matters — on you.',
  },
  {
    Icon: MindfulHeartIcon,
    titleEditable: 'features-page-reason-pressure-title',
    title: 'Progress, Not Pressure',
    defaultStyle: false,
    descEditable: 'features-page-reason-pressure-desc',
    desc: 'Built to support consistency without guilt.',
  },
  {
    Icon: BoltIcon,
    titleEditable: 'features-page-reason-fast-title',
    title: 'Lightweight & Fast',
    defaultStyle: false,
    descEditable: 'features-page-reason-fast-desc',
    desc: 'Small app size that runs smoothly on any device.',
  },
  {
    Icon: CloudSyncIcon,
    titleEditable: 'features-page-reason-sync-title',
    title: 'Sync Across Devices',
    defaultStyle: false,
    descEditable: 'features-page-reason-sync-desc',
    desc: 'Pick up where you left off, anytime.',
  },
  {
    Icon: PhoneUpdateIcon,
    titleEditable: 'features-page-reason-improving-title',
    title: 'Constantly Improving',
    defaultStyle: false,
    descEditable: 'features-page-reason-improving-desc',
    desc: 'We update regularly based on real user feedback.',
  },
]

export default function ReasonsGridSection() {
  return (
    <section
      className="m-0 py-[96px] max-[991px]:py-[72px] max-[575px]:py-[48px]"
      data-page-id="features"
      data-section-id="features-reasons"
    >
      <Container>
        <div className="relative z-[1] mx-auto mb-[64px] flex max-w-[460px] flex-col items-center justify-center gap-y-[32px] text-center">
          <h2
            className="text-h2 text-gradient m-0 text-center leading-[1em]! max-[991px]:max-w-[600px] max-[991px]:tracking-[-4px]! max-[575px]:max-w-[500px] max-[575px]:tracking-[-3px]!"
            data-editable="features-page-reasons-title"
          >
            More Reasons to Love Glowingly
          </h2>
        </div>

        <div className="m-0 grid grid-cols-3 grid-rows-[minmax(75px,1fr)] gap-[8px] max-[991px]:grid-cols-2 max-[991px]:gap-[4px] max-[575px]:grid-cols-1">
          {REASONS.map((item) => {
            const IconComponent = item.Icon
            return (
              <div
                key={item.titleEditable}
                className="flex h-full min-h-[238px] flex-col gap-y-[18px] rounded-[24px] bg-[var(--color-surface-glass)] p-[32px] max-[991px]:min-h-[186px] max-[575px]:min-h-0 max-[575px]:gap-y-[16px] max-[575px]:rounded-[20px] max-[575px]:p-[24px]"
              >
                <IconComponent className="h-[32px] w-[32px] shrink-0" />
                <div className="flex flex-col gap-y-[6px]">
                  <h3
                    className={`text-card-title m-0 fill-[var(--color-heading-accent)] text-[var(--color-heading-accent)] max-[991px]:tracking-normal! ${
                      item.defaultStyle
                        ? 'font-bold! tracking-normal!'
                        : 'font-semibold! tracking-[-1px]!'
                    }`}
                    data-editable={item.titleEditable}
                  >
                    {item.title}
                  </h3>
                  <p
                    className="text-p2-regular m-0 fill-[var(--color-paragraph)] font-normal! text-[var(--color-paragraph)] max-[575px]:text-[14px]!"
                    data-editable={item.descEditable}
                  >
                    {item.desc}
                  </p>
                </div>
              </div>
            )
          })}
        </div>
      </Container>
    </section>
  )
}
