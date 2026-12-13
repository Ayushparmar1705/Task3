import Container from '../../ui/Container.jsx'
import {
  HappyEmojiDeco,
  HeartDeco,
  NodesDeco,
  QuoteDeco,
  StarIcon,
  SurprisedEmojiDeco,
  ThumbDeco,
} from '../../ui/Icons.jsx'

const REVIEWS = [
  {
    key: 'one',
    title: '“Helps me stay grounded!',
    quote:
      'The meditative features of Glowingly give me a moment of peace amid my busy work life. It’s become an essential part of my day.',
    avatar: '/assets/home/avatar-3.webp',
    author: 'Annie',
    score: '5.0',
  },
  {
    key: 'two',
    title: '“Finally, something that works!',
    quote:
      'I’ve downloaded countless apps, but Glowingly is the first that actually helps me connect with myself and manage stress effectively.',
    avatar: '/assets/home/avatar-1.webp',
    author: 'Sam',
    score: '5.0',
  },
  {
    key: 'three',
    title: '“Incredible support system!',
    quote:
      'The community aspect of Glowingly is amazing. Sharing experiences and tips with others makes me feel less alone in my journey.',
    avatar: '/assets/home/avatar-4.webp',
    author: 'Taylor',
    score: '5.0',
  },
]

export default function TestimonialsSection() {
  return (
    <section
      id="testimonials"
      className="m-0 py-[96px] max-[991px]:py-[72px] max-[575px]:py-[48px]"
      data-page-id="home"
      data-section-id="home-testimonials"
    >
      <Container className="relative z-[1]">
        <div className="relative z-[1] flex flex-col items-center justify-center max-[991px]:z-[2]">
          <div
            className="pointer-events-none absolute -z-[1] h-[317px] w-[386px] max-[991px]:inset-[auto_0%_-120px_auto] max-[991px]:h-[182.32px] max-[991px]:w-[222px]"
            aria-hidden="true"
          >
            <div className="absolute inset-[auto_auto_0%_0%] h-[222px] w-[222px] bg-[var(--color-accent-blue)] opacity-40 blur-[100px]" />
            <div className="absolute inset-[10%_10%_auto_auto] h-[222px] w-[222px] bg-[var(--color-accent-pink)] opacity-40 blur-[100px]" />
          </div>

          <img
            data-editable="home-testimonials-icon"
            className="mb-[18px] h-[56px] w-[56px] overflow-hidden rounded-[14px] object-cover"
            src="/assets/brand/brand-mark-rainbow.svg"
            alt="Glowingly"
          />
          <h2
            className="text-h2 text-gradient m-0 text-center leading-[1em]! max-[991px]:max-w-[600px] max-[991px]:tracking-[-4px]! max-[575px]:max-w-[500px] max-[575px]:tracking-[-3px]!"
            data-editable="home-testimonials-title"
          >
            120,000+
          </h2>
          <p
            className="text-p2-medium mt-[5px] mb-0 text-[var(--color-text)]"
            data-editable="home-testimonials-subtitle"
          >
            People reviewed!
          </p>

          <div className="mt-[32px] flex items-center" data-anim="testimonials-avatars">
            <img
              data-editable="home-testimonials-avatar-one"
              className="testimonials-avatar-sm-left -mr-[8px] h-[48px] w-[48px] translate-x-[78px] scale-[1.2] rounded-full object-cover"
              src="/assets/home/avatar-4.webp"
              alt="Community reviewer 4"
              loading="lazy"
            />
            <img
              data-editable="home-testimonials-avatar-two"
              className="testimonials-avatar-lg-a -mr-[8px] h-[64px] w-[64px] translate-x-[28px] scale-[0.6] rounded-full object-cover"
              src="/assets/home/avatar-3.webp"
              alt="Community reviewer 3"
              loading="lazy"
            />
            <img
              data-editable="home-testimonials-avatar-three"
              className="testimonials-avatar-lg-b -mr-[8px] h-[64px] w-[64px] -translate-x-[28px] scale-[0.6] rounded-full object-cover"
              src="/assets/home/avatar-2.webp"
              alt="Community reviewer 2"
              loading="lazy"
            />
            <img
              data-editable="home-testimonials-avatar-four"
              className="testimonials-avatar-sm-right -mr-[8px] h-[48px] w-[48px] -translate-x-[78px] scale-[1.4] rounded-full object-cover"
              src="/assets/home/avatar-1.webp"
              alt="Community reviewer 1"
              loading="lazy"
            />
          </div>
        </div>

        <div className="relative z-[1]" data-anim="testimonials-stage">
          <div className="relative z-[2] mt-[96px]">
            <div
              className="relative flex cursor-grab touch-pan-y flex-row items-center justify-start overflow-hidden select-none [&.is-dragging]:cursor-grabbing"
              data-anim="testimonials-marquee"
            >
              <div
                className="flex flex-row items-stretch gap-[20px] will-change-transform"
                data-anim="testimonials-track"
              >
                {/* Canonical editable testimonial group */}
                <div
                  className="flex shrink-0 flex-row justify-between gap-[20px]"
                  data-anim="testimonials-canonical"
                >
                  {REVIEWS.map((review) => (
                    <article
                      key={review.key}
                      className="mr-[10px] flex w-[372px] min-w-[372px] flex-col items-start gap-y-[18px] rounded-[24px] bg-[var(--color-surface-glass)] p-[32px] backdrop-blur-[12px] max-[575px]:w-[300px] max-[575px]:min-w-[300px]"
                    >
                      <h3
                        className="text-h4 m-0 font-semibold! tracking-[-1px]! text-[var(--color-heading-accent)]"
                        data-editable={`home-review-${review.key}-title`}
                      >
                        {review.title}
                      </h3>
                      <p
                        className="text-p2-medium m-0 text-[var(--color-paragraph)]"
                        data-editable={`home-review-${review.key}-quote`}
                      >
                        {review.quote}
                      </p>
                      <div className="mt-[14px] flex w-full items-center justify-between gap-x-[20px]">
                        <div className="flex items-center gap-x-[8px]">
                          <img
                            data-editable={`home-review-${review.key}-avatar`}
                            className="h-[24px] w-[24px] min-w-[24px] rounded-full object-cover"
                            src={review.avatar}
                            alt={review.author}
                          />
                          <p
                            className="text-p2-regular m-0"
                            data-editable={`home-review-${review.key}-author`}
                          >
                            {review.author}
                          </p>
                        </div>
                        <div className="flex items-center gap-x-[8px]">
                          <p
                            className="text-p2-regular m-0"
                            data-editable={`home-review-${review.key}-score`}
                          >
                            {review.score}
                          </p>
                          <StarIcon className="h-[20px] w-[20px]" />
                        </div>
                      </div>
                    </article>
                  ))}
                </div>

                {/* Seamless non-editable clones for infinite marquee */}
                <div
                  className="flex shrink-0 flex-row justify-between gap-[20px]"
                  aria-hidden="true"
                  data-anim="testimonials-clone"
                />
                <div
                  className="flex shrink-0 flex-row justify-between gap-[20px]"
                  aria-hidden="true"
                  data-anim="testimonials-clone"
                />
              </div>

              <div
                className="pointer-events-none absolute inset-[0%_auto_0%_0%] z-[2] h-full w-[15%] bg-[linear-gradient(90deg,var(--color-background)_12%,rgba(255,255,255,0)_100%)]"
                aria-hidden="true"
              />
              <div
                className="pointer-events-none absolute inset-[0%_0%_0%_auto] z-[2] h-full w-[15%] rotate-180 bg-[linear-gradient(90deg,var(--color-background)_12%,rgba(255,255,255,0)_100%)]"
                aria-hidden="true"
              />
            </div>

            <HappyEmojiDeco className="deco-emoji-top-left pointer-events-none absolute inset-[-28px_auto_auto_227px] -z-[1] h-[56.591px] w-[56.591px] -rotate-[21.749deg] max-[575px]:inset-[-20px_auto_auto_60px] max-[575px]:h-[36px] max-[575px]:w-[36px]" />
          </div>

          <QuoteDeco
            className="pointer-events-none absolute inset-[0%_auto_auto_-20px] z-[2] h-[32px] w-[40px] max-[575px]:inset-[-50px_auto_auto_45%]"
            data-anim="deco-quote"
          />
          <HeartDeco
            className="pointer-events-none absolute inset-[auto_auto_10px_227px] z-[2] h-[56.591px] w-[56.591px] max-[575px]:inset-[auto_160px_-40px_auto] max-[575px]:h-[27px] max-[575px]:w-[27px]"
            data-anim="deco-heart"
          />
          <SurprisedEmojiDeco
            className="pointer-events-none absolute inset-[auto_254px_auto_auto] z-[2] h-[67px] w-[67px] max-[575px]:inset-[auto_auto_-20px_45px] max-[575px]:h-[27px] max-[575px]:w-[27px]"
            data-anim="deco-surprised"
          />
          <ThumbDeco
            className="pointer-events-none absolute inset-[-50px_160px_auto_auto] z-[2] h-[70px] w-[70px] max-[575px]:inset-[-20px_60px_auto_auto] max-[575px]:z-[0] max-[575px]:h-[30px] max-[575px]:w-[30px]"
            data-anim="deco-thumb"
          />
          <NodesDeco
            className="pointer-events-none absolute inset-[auto_auto_-30px_55%] z-[2] h-[70px] w-[70px] max-[575px]:inset-[auto_60px_0_auto] max-[575px]:h-[30px] max-[575px]:w-[30px]"
            data-anim="deco-nodes"
          />
        </div>
      </Container>
    </section>
  )
}
