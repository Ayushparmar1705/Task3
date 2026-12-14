import { StarIcon } from '../../ui/Icons.jsx'

const REVIEWS = [
  {
    title: '“Helps me stay grounded!',
    quote: "The meditative features of Lumora give me a moment of peace amid my busy work life. It's become an essential part of my day.”",
    author: 'Annie',
    avatar: '/assets/feedback/avatar-3.webp',
  },
  {
    title: '“Finally, something that works!',
    quote: "I've downloaded countless apps, but Lumora is the first that actually helps me connect with myself and manage stress effectively.”",
    author: 'Sam',
    avatar: '/assets/feedback/avatar-1.webp',
  },
  {
    title: '“Incredible support system!',
    quote: 'The community aspect of Lumora is amazing. Sharing experiences and tips with others makes me feel less alone in my journey.”',
    author: 'Taylor',
    avatar: '/assets/feedback/avatar-4.webp',
  },
]

// Preserve the reference page's five rows and review order.
const REVIEW_ORDER = [0, 1, 2, 1, 2, 0, 2, 0, 1, 1, 2, 0, 0, 1, 2]

export default function FeedbackReviewsSection() {
  return (
    <section
      className="relative z-[1] mt-[96px] grid grid-cols-3 items-start gap-[18px] max-[991px]:mt-[72px] max-[991px]:grid-cols-1 max-[575px]:mt-[32px]"
      data-section-id="feedback-reviews"
      aria-label="Customer feedback"
    >
      {REVIEW_ORDER.map((reviewIndex, index) => {
        const review = REVIEWS[reviewIndex]
        const marker = `feedback-review-${index + 1}`
        return (
          <article
            key={marker}
            className="flex min-w-0 flex-col items-start gap-y-[18px] rounded-[24px] bg-[var(--color-surface-glass)] p-[32px] backdrop-blur-[12px]"
            aria-labelledby={`${marker}-title`}
          >
            <h2 id={`${marker}-title`} className="text-h4 m-0 font-semibold tracking-[-1px] text-[var(--color-heading-accent)]" data-editable={`${marker}-title`}>
              {review.title}
            </h2>
            <p className="text-p2-medium m-0 text-[var(--color-paragraph)]" data-editable={`${marker}-quote`}>{review.quote}</p>
            <div className="mt-[14px] flex w-full items-center justify-between gap-x-[20px]">
              <div className="flex items-center gap-x-[8px]">
                <img className="h-[24px] w-[24px] shrink-0 rounded-full object-cover" src={review.avatar} alt="" width={24} height={24} loading="lazy" data-editable={`${marker}-avatar`} />
                <p className="text-p2-regular m-0" data-editable={`${marker}-author`}>{review.author}</p>
              </div>
              <div className="flex items-center gap-x-[8px]" aria-label="5.0 out of 5 stars">
                <span className="text-p2-regular" data-editable={`${marker}-score`}>5.0</span>
                <StarIcon className="h-[20px] w-[20px]" />
              </div>
            </div>
          </article>
        )
      })}
    </section>
  )
}
