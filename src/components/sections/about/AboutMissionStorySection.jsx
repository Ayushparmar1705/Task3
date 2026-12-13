import Container from '../../ui/Container.jsx'

export default function AboutMissionStorySection() {
  return (
    <section
      className="py-[96px] max-[991px]:py-[72px] max-[575px]:py-[48px]"
      data-page-id="about"
      data-section-id="about-mission-story"
    >
      <Container>
        <div className="grid grid-cols-2 grid-rows-[minmax(75px,1fr)] gap-x-[80px] gap-y-[8px] max-[991px]:gap-x-[45px] max-[575px]:grid-cols-1 max-[575px]:gap-y-[40px]">
          <div className="flex flex-col gap-y-[32px] max-[991px]:gap-y-[24px]">
            <h3
              className="text-h2 text-gradient m-0 max-w-[280px] text-left leading-[1em]! max-[991px]:max-w-[600px] max-[991px]:text-center! max-[991px]:tracking-[-4px]! max-[575px]:max-w-[500px] max-[575px]:tracking-[-3px]!"
              data-editable="about-page-mission-title"
            >
              Our Mission
            </h3>
            <p
              className="text-p2-medium m-0 text-[var(--color-paragraph)]"
              data-editable="about-page-mission-desc"
            >
              We believe that taking care of yourself shouldn’t feel like a chore. Glowingly was
              created to offer a space where daily wellness feels light, not loaded. We focus on
              simple guidance, flexible tools, and a calming experience — so you can show up for
              yourself without pressure.
            </p>
          </div>

          <div className="flex flex-col gap-y-[32px] max-[991px]:gap-y-[24px]">
            <h3
              className="text-h2 text-gradient m-0 max-w-[280px] text-left leading-[1em]! max-[991px]:max-w-[600px] max-[991px]:text-center! max-[991px]:tracking-[-4px]! max-[575px]:max-w-[500px] max-[575px]:tracking-[-3px]!"
              data-editable="about-page-story-title"
            >
              Our Story
            </h3>
            <p
              className="text-p2-medium m-0 text-[var(--color-paragraph)]"
              data-editable="about-page-story-desc"
            >
              Glowingly was born out of frustration with apps that demanded too much or felt too
              clinical. We wanted something softer — a space that gently supports the ups and downs
              of real life. What started as a passion project is now a growing community of users
              who value mindfulness, simplicity, and self-kindness.
            </p>
          </div>
        </div>
      </Container>
    </section>
  )
}
