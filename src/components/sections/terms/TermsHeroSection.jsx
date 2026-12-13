import Container from '../../ui/Container.jsx'

export default function TermsHeroSection() {
  return (
    <section
      className="relative z-1 flex w-full items-center justify-center overflow-visible pt-[196px] pb-[96px] max-[991px]:pt-[110px] max-[991px]:pb-[72px] max-[575px]:pt-[110px] max-[575px]:pb-[32px]"
      data-page-id="terms"
      data-section-id="terms-hero"
    >
      <Container>
        <div className="relative m-0 flex flex-col items-center gap-[32px] max-[991px]:gap-[22.62px] max-[575px]:gap-[13.47px]">
          <div className="relative m-0 flex items-center justify-center gap-[10px] rounded-[30px] px-[16px] py-[6px] max-[991px]:flex-wrap max-[991px]:gap-[7.07px] max-[575px]:gap-[4.21px]">
            <p
              className="text-p2-semibold m-0 text-[var(--color-text-soft)] max-[991px]:text-[14px]! max-[575px]:text-[13px]!"
              data-editable="terms-page-hero-updated-label"
            >
              Last update:
            </p>
            <p
              className="text-p2-semibold m-0 text-[var(--color-text)] max-[991px]:text-[14px]! max-[575px]:text-[13px]!"
              data-editable="terms-page-hero-updated-date"
            >
              12 March, 2026
            </p>
          </div>

          <h1
            className="text-h1 m-0 w-auto bg-[linear-gradient(103.71deg,rgb(151,212,255)_0%,rgb(255,188,146)_49.8747%,rgb(244,127,255)_100%)] bg-clip-text text-center leading-[1em]! tracking-[-2px]! text-transparent max-[991px]:w-full max-[991px]:tracking-[-2px]! max-[575px]:tracking-[-2px]!"
            data-editable="terms-page-hero-title"
          >
            Terms of Service
          </h1>

          <p
            className="text-p2-medium m-0 w-auto max-w-[580px] text-center text-[var(--color-text-soft)] max-[991px]:w-full max-[991px]:text-[14px]! max-[575px]:text-[13px]!"
            data-editable="terms-page-hero-subtitle"
          >
            These terms outline your rights and responsibilities when using Glowingly. Please take a
            moment to read them before getting started.
          </p>
        </div>
      </Container>
    </section>
  )
}
