import { StarIcon } from '../../ui/Icons.jsx'

export default function FeedbackHeroSection() {
  return (
    <section
      className="flex items-center justify-between gap-[48px] max-[575px]:flex-col max-[575px]:justify-center max-[575px]:gap-y-[32px]"
      data-section-id="feedback-hero"
      aria-labelledby="feedback-title"
    >
      <div className="relative z-[1] flex w-full max-w-[640px] flex-col items-start justify-center gap-y-[32px] max-[991px]:max-w-[500px] max-[575px]:max-w-none max-[575px]:items-center">
        <p
          className="text-p2-semibold m-0 rounded-full border border-[var(--color-border-card)] bg-[linear-gradient(96deg,var(--color-badge-blue)_7.9%,var(--color-badge-peach)_50.19%,var(--color-badge-pink)_92.7%)] px-[16px] py-[6px]"
          data-editable="feedback-hero-badge"
        >
          Testimonials
        </p>
        <h1
          id="feedback-title"
          className="text-h1 text-gradient m-0 w-full pb-[10px] leading-[1em]! max-[991px]:tracking-[-4px]! max-[575px]:text-center max-[575px]:tracking-[-3px]!"
          data-editable="feedback-hero-title"
        >
          What People are saying about{' '}
          <br className="hidden max-[575px]:block" />
          Lumora
        </h1>
        <div
          className="pointer-events-none absolute right-[-100px] bottom-[-100px] -z-[1] h-[256px] w-[354px] max-[575px]:right-[-50px] max-[575px]:bottom-0 max-[575px]:h-[144.63px] max-[575px]:w-[200px]"
          aria-hidden="true"
        >
          <div className="absolute top-0 left-0 h-[174px] w-[174px] bg-[var(--color-accent-pink)] opacity-50 blur-[100px] max-[575px]:h-[100px] max-[575px]:w-[100px]" />
          <div className="absolute top-[30%] right-0 h-[174px] w-[174px] bg-[var(--color-accent-pink)] opacity-50 blur-[100px] max-[991px]:h-[118px] max-[991px]:w-[118px] max-[575px]:h-[100px] max-[575px]:w-[100px]" />
          <div className="absolute top-0 right-0 h-[174px] w-[174px] bg-[var(--color-accent-blue)] opacity-50 blur-[100px] max-[991px]:h-[118px] max-[991px]:w-[118px] max-[575px]:h-[100px] max-[575px]:w-[100px]" />
          <div className="absolute top-0 left-[35%] h-[174px] w-[174px] bg-[var(--color-accent-peach)] opacity-50 blur-[100px] max-[991px]:h-[118px] max-[991px]:w-[118px] max-[575px]:h-[100px] max-[575px]:w-[100px]" />
        </div>
      </div>

      <div className="relative z-[1] flex shrink-0 flex-col items-end max-[575px]:items-center">
        <div className="mb-[30px] flex items-center gap-x-[8px] max-[575px]:mb-[8px]" aria-label="Average rating: 4.8 out of 5">
          <span className="text-h2 text-gradient leading-[1em]!" data-editable="feedback-average-rating">4.8</span>
          <StarIcon className="h-[34px] w-[34px] max-[575px]:h-[24px] max-[575px]:w-[24px]" />
        </div>
        <span className="text-h4 font-semibold tracking-[-1px] text-[var(--color-heading-accent)] max-[991px]:tracking-normal" data-editable="feedback-review-count">120,000+</span>
        <span className="text-p2-regular" data-editable="feedback-review-label">People reviewed!</span>
        <div className="mt-[18px] flex items-center max-[575px]:mt-[8px]" aria-hidden="true">
          {[4, 3, 2, 1].map((avatar) => (
            <img
              key={avatar}
              className="-mr-[8px] h-[48px] w-[48px] rounded-full object-cover max-[991px]:h-[32px] max-[991px]:w-[32px]"
              src={`/assets/feedback/avatar-${avatar}.webp`}
              alt=""
              width={48}
              height={48}
              data-editable={`feedback-summary-avatar-${avatar}`}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
