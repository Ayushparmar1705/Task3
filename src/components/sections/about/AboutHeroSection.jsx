import Container from '../../ui/Container.jsx'

export default function AboutHeroSection() {
  return (
    <section
      className="relative z-[1] flex w-full items-center justify-center overflow-visible bg-[var(--color-background)] pt-[196px] pb-[96px] max-[991px]:pt-[110px] max-[991px]:pb-[72px] max-[575px]:pt-[110px] max-[575px]:pb-[32px]"
      data-page-id="about"
      data-section-id="about-hero"
    >
      <Container>
        <div className="relative z-[1] mb-[64px] flex max-w-[700px] flex-col items-start justify-center gap-y-[32px] text-left max-[991px]:mb-[48px] max-[991px]:max-w-[500px] max-[575px]:mb-[24px] max-[575px]:max-w-[400px] max-[575px]:gap-y-[24px]">
          <div className="flex items-center justify-center rounded-full border border-[var(--color-border-card)] bg-[linear-gradient(96deg,var(--color-badge-blue)_7.9%,var(--color-badge-peach)_50.19%,var(--color-badge-pink)_92.7%)] px-4 py-[6px]">
            <p
              className="text-p2-semibold m-0 text-[var(--color-text)] max-[575px]:text-[14px]!"
              data-editable="about-page-hero-badge"
            >
              About Us
            </p>
          </div>

          <h1
            className="text-h1 text-gradient m-0 text-left leading-[1em]! max-[991px]:max-w-[600px] max-[991px]:text-center! max-[991px]:tracking-[-4px]! max-[575px]:max-w-[500px] max-[575px]:tracking-[-3px]!"
            data-editable="about-page-hero-title"
          >
            We Built Glowingly to Make Self-Care Feel Natural
          </h1>

          <div
            className="pointer-events-none absolute right-[-100px] bottom-[-100px] -z-[1] h-[256px] w-[354px] max-[575px]:right-[-50px] max-[575px]:bottom-0 max-[575px]:h-[144.63px] max-[575px]:w-[200px]"
            aria-hidden="true"
          >
            <div className="absolute top-0 left-0 h-[174px] w-[174px] shrink-0 bg-[var(--color-accent-pink)] opacity-50 blur-[100px] max-[991px]:h-[118px] max-[991px]:w-[118px] max-[575px]:h-[100px] max-[575px]:w-[100px]" />
            <div className="absolute top-[30%] right-0 h-[174px] w-[174px] shrink-0 bg-[var(--color-accent-pink)] opacity-50 blur-[100px] max-[991px]:h-[118px] max-[991px]:w-[118px] max-[575px]:h-[100px] max-[575px]:w-[100px]" />
            <div className="absolute top-0 right-0 h-[174px] w-[174px] shrink-0 bg-[var(--color-accent-blue)] opacity-50 blur-[100px] max-[991px]:h-[118px] max-[991px]:w-[118px] max-[575px]:h-[100px] max-[575px]:w-[100px]" />
            <div className="absolute top-0 left-[35%] h-[174px] w-[174px] shrink-0 bg-[var(--color-accent-peach)] opacity-50 blur-[100px] max-[991px]:h-[118px] max-[991px]:w-[118px] max-[575px]:h-[100px] max-[575px]:w-[100px]" />
          </div>
        </div>

        <div className="flex w-full items-start justify-between gap-10 max-[575px]:flex-col">
          <div className="max-w-[371px] max-[575px]:max-w-none">
            <p
              className="text-p2-regular m-0 text-[var(--color-paragraph)] max-[575px]:text-[14px]!"
              data-editable="about-page-hero-desc"
            >
              It started with a simple goal — to help people slow down, check in with themselves,
              and feel a little better each day. Now, Glowingly supports thousands in building small
              habits with big impact.
            </p>
          </div>

          <div className="relative z-[1] w-full max-w-[572px] overflow-hidden rounded-[12px]">
            <img
              data-editable="about-page-hero-photo"
              data-anim="about-hero-photo"
              className="block h-full max-h-[327px] w-full max-w-full scale-[1.2] object-cover"
              src="/assets/about/team-hero.webp"
              alt="The Glowingly team collaborating"
              width={1144}
              height={654}
            />
          </div>
        </div>
      </Container>
    </section>
  )
}
