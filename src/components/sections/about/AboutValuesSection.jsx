import Container from '../../ui/Container.jsx'

export default function AboutValuesSection() {
  return (
    <section
      className="py-[96px] max-[991px]:py-[72px] max-[575px]:py-[48px]"
      data-page-id="about"
      data-section-id="about-values"
    >
      <Container>
        <div className="relative z-[2] flex items-start justify-center overflow-visible">
          <div
            className="pointer-events-none absolute top-[-100px] -z-[2] h-[256px] w-[354px] opacity-80"
            aria-hidden="true"
          >
            <div className="absolute top-0 left-0 h-[174px] w-[174px] shrink-0 bg-[var(--color-accent-pink)] opacity-50 blur-[100px] max-[991px]:h-[118px] max-[991px]:w-[118px] max-[575px]:h-[100px] max-[575px]:w-[100px]" />
            <div className="absolute top-[30%] right-0 h-[174px] w-[174px] shrink-0 bg-[var(--color-accent-pink)] opacity-50 blur-[100px] max-[991px]:h-[118px] max-[991px]:w-[118px] max-[575px]:h-[100px] max-[575px]:w-[100px]" />
            <div className="absolute top-0 right-0 h-[174px] w-[174px] shrink-0 bg-[var(--color-accent-blue)] opacity-50 blur-[100px] max-[991px]:h-[118px] max-[991px]:w-[118px] max-[575px]:h-[100px] max-[575px]:w-[100px]" />
            <div className="absolute top-0 left-[35%] h-[174px] w-[174px] shrink-0 bg-[var(--color-accent-peach)] opacity-50 blur-[100px] max-[991px]:h-[118px] max-[991px]:w-[118px] max-[575px]:h-[100px] max-[575px]:w-[100px]" />
          </div>

          <div
            className="pointer-events-none absolute bottom-[-150px] -z-[2] h-[256px] w-[354px] opacity-60"
            aria-hidden="true"
          >
            <div className="absolute top-0 left-0 h-[174px] w-[174px] shrink-0 bg-[var(--color-accent-pink)] opacity-50 blur-[100px] max-[991px]:h-[118px] max-[991px]:w-[118px] max-[575px]:h-[100px] max-[575px]:w-[100px]" />
            <div className="absolute top-[30%] right-0 h-[174px] w-[174px] shrink-0 bg-[var(--color-accent-pink)] opacity-50 blur-[100px] max-[991px]:h-[118px] max-[991px]:w-[118px] max-[575px]:h-[100px] max-[575px]:w-[100px]" />
            <div className="absolute top-0 right-0 h-[174px] w-[174px] shrink-0 bg-[var(--color-accent-blue)] opacity-50 blur-[100px] max-[991px]:h-[118px] max-[991px]:w-[118px] max-[575px]:h-[100px] max-[575px]:w-[100px]" />
            <div className="absolute top-0 left-[35%] h-[174px] w-[174px] shrink-0 bg-[var(--color-accent-peach)] opacity-50 blur-[100px] max-[991px]:h-[118px] max-[991px]:w-[118px] max-[575px]:h-[100px] max-[575px]:w-[100px]" />
          </div>

          <div className="relative z-[1] flex w-[1158px] max-w-full flex-col items-center justify-start gap-y-[72px] rounded-[18px] p-[96px] max-[991px]:w-full max-[991px]:gap-y-[48px] max-[991px]:p-[48px] max-[575px]:px-[24px] max-[575px]:py-[48px]">
            <h2
              className="text-h2 text-gradient m-0 leading-[1.2em]! max-[575px]:tracking-[-1px]!"
              data-editable="about-page-values-title"
            >
              What Drives Us
            </h2>

            <div className="relative flex w-[918px] max-w-full flex-col items-start gap-y-[48px] max-[575px]:gap-y-[20.21px]">
              <div className="relative grid w-full grid-cols-2 grid-rows-[minmax(75px,1fr)] items-start gap-[16px] max-[991px]:gap-[45.25px] max-[575px]:grid-cols-1 max-[575px]:gap-y-[32px]">
                <div className="relative flex max-w-[451px] flex-col items-start justify-center gap-y-[6px] max-[991px]:max-w-full max-[991px]:gap-y-[8px] max-[575px]:gap-y-[2.53px]">
                  <h3
                    className="text-card-title m-0 font-semibold! tracking-[-1px]! text-[var(--color-heading-accent)] max-[991px]:tracking-normal!"
                    data-editable="about-page-value-simplicity-title"
                  >
                    Simplicity
                  </h3>
                  <p
                    className="text-p2-regular m-0 text-[var(--color-paragraph)] max-[575px]:text-[14px]!"
                    data-editable="about-page-value-simplicity-desc"
                  >
                    We design tools that feel effortless — so people can focus on themselves, not
                    the app.
                  </p>
                </div>

                <div className="relative flex max-w-[451px] flex-col items-start justify-center gap-y-[6px] max-[991px]:max-w-full max-[991px]:gap-y-[8px] max-[575px]:gap-y-[2.53px]">
                  <h3
                    className="text-card-title m-0 font-semibold! tracking-[-1px]! text-[var(--color-heading-accent)] max-[991px]:tracking-normal!"
                    data-editable="about-page-value-compassion-title"
                  >
                    Compassion
                  </h3>
                  <p
                    className="text-p2-regular m-0 text-[var(--color-paragraph)] max-[575px]:text-[14px]!"
                    data-editable="about-page-value-compassion-desc"
                  >
                    We care deeply about the people using Glowingly. Every feature is made with
                    empathy and real-life in mind.
                  </p>
                </div>
              </div>

              <div className="relative grid w-full grid-cols-2 grid-rows-[minmax(75px,1fr)] items-start gap-[16px] max-[991px]:gap-[45.25px] max-[575px]:grid-cols-1 max-[575px]:gap-y-[32px]">
                <div className="relative flex max-w-[451px] flex-col items-start justify-center gap-y-[6px] max-[991px]:max-w-full max-[991px]:gap-y-[8px] max-[575px]:gap-y-[2.53px]">
                  <h3
                    className="text-card-title m-0 font-semibold! tracking-[-1px]! text-[var(--color-heading-accent)] max-[991px]:tracking-normal!"
                    data-editable="about-page-value-innovation-title"
                  >
                    Innovation
                  </h3>
                  <p
                    className="text-p2-regular m-0 text-[var(--color-paragraph)] max-[575px]:text-[14px]!"
                    data-editable="about-page-value-innovation-desc"
                  >
                    We embrace creativity and bold ideas, always pushing the boundaries to deliver
                    groundbreaking experiences.
                  </p>
                </div>

                <div className="relative flex max-w-[451px] flex-col items-start justify-center gap-y-[6px] max-[991px]:max-w-full max-[991px]:gap-y-[8px] max-[575px]:gap-y-[2.53px]">
                  <h3
                    className="text-card-title m-0 font-semibold! tracking-[-1px]! text-[var(--color-heading-accent)] max-[991px]:tracking-normal!"
                    data-editable="about-page-value-privacy-title"
                  >
                    Privacy
                  </h3>
                  <p
                    className="text-p2-regular m-0 text-[var(--color-paragraph)] max-[575px]:text-[14px]!"
                    data-editable="about-page-value-privacy-desc"
                  >
                    We respect your space. Glowingly is ad-free, and your data is never sold —
                    because trust matters.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  )
}
