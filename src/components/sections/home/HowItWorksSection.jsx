const STEPS = [
  {
    num: '1',
    numEditable: 'home-how-step-one-num',
    title: 'Open the App',
    titleEditable: 'home-how-step-one-title',
    copy: 'Back to the Future will live forever in the minds of fans everywhere. The Hollywood classic touched generations and continues to be instantly recognizable.',
    copyEditable: 'home-how-step-one-copy',
  },
  {
    num: '2',
    numEditable: 'home-how-step-two-num',
    title: 'Choose Your Tasks',
    titleEditable: 'home-how-step-two-title',
    copy: 'Pick from simple self-care activities like stretching, hydration, or mindfulness. Do what feels right for you.',
    copyEditable: 'home-how-step-two-copy',
  },
  {
    num: '3',
    numEditable: 'home-how-step-three-num',
    title: 'Track Your Glow',
    titleEditable: 'home-how-step-three-title',
    copy: 'Complete your tasks and see your progress grow. Streaks and gentle reminders keep you motivated every day.',
    copyEditable: 'home-how-step-three-copy',
  },
]

const OVERLAY_SCREENS = [
  {
    anim: 'how-screen-1',
    editable: 'home-how-screen-two',
    src: '/assets/home/screen-greeting-v5.webp',
    alt: 'Glowingly daily greeting screen',
  },
  {
    anim: 'how-screen-2',
    editable: 'home-how-screen-three',
    src: '/assets/home/screen-tasks.webp',
    alt: 'Glowingly to-do list screen',
  },
  {
    anim: 'how-screen-3',
    editable: 'home-how-screen-four',
    src: '/assets/home/screen-progress-v2.webp',
    alt: 'Glowingly progress chart screen',
  },
]

export default function HowItWorksSection() {
  return (
    <div
      className="relative mt-[470px] flex h-[1600px] items-start justify-between gap-x-[60px] max-[575px]:mt-[470px]"
      data-page-id="home"
      data-section-id="home-how-it-works"
      data-anim="how-track"
    >
      <div className="sticky inset-[0_auto_auto_auto] mb-[87px] flex w-full items-center justify-between gap-x-[60px] max-[991px]:gap-x-0 max-[575px]:flex-col">
        <div className="relative flex w-1/2 max-w-[470px] flex-col items-start justify-center gap-y-[48px] max-[991px]:gap-y-[32px] max-[575px]:w-full max-[575px]:max-w-none max-[575px]:gap-y-[48px]">
          <h2
            className="text-h1 text-gradient m-0 text-center leading-[1em]! max-[991px]:max-w-[600px] max-[991px]:tracking-[-4px]! max-[575px]:max-w-[500px] max-[575px]:tracking-[-3px]!"
            data-editable="home-how-title"
          >
            How It Works
          </h2>

          <div className="relative z-[1] flex items-center justify-center">
            <div className="relative z-[1] flex h-[460px] flex-col items-start gap-y-[96px] overflow-hidden pt-[64px] max-[991px]:pt-[32px] max-[575px]:h-[140px] max-[575px]:pt-0">
              <div
                className="flex flex-col items-start gap-y-[96px] will-change-transform max-[575px]:gap-y-[32px]"
                data-anim="how-steps-track"
              >
                {STEPS.map((step) => (
                  <div
                    key={step.numEditable}
                    className="flex items-start gap-[32px] max-[991px]:gap-x-[24px]"
                  >
                    <p
                      className="text-p2-regular m-0 flex aspect-square h-[48px] w-[48px] shrink-0 flex-col items-center justify-center rounded-[18px] border border-[var(--color-border-card)] bg-[var(--color-surface-glass)] p-[10px] text-[var(--color-text)] max-[991px]:h-[36px] max-[991px]:w-[36px] max-[991px]:rounded-[12px] max-[575px]:text-[20px]! max-[575px]:leading-[24px]!"
                      data-editable={step.numEditable}
                    >
                      {step.num}
                    </p>
                    <div className="flex flex-col items-start gap-y-[12px] max-[575px]:gap-y-[8px]">
                      <h3
                        className="text-h4 m-0 font-semibold! tracking-[-1px]! text-[var(--color-text)]"
                        data-editable={step.titleEditable}
                      >
                        {step.title}
                      </h3>
                      <p
                        className="text-p2-medium m-0 text-[var(--color-paragraph)]"
                        data-editable={step.copyEditable}
                      >
                        {step.copy}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div
              className="pointer-events-none absolute inset-[-31.5px_auto_auto_103px] -z-[2] h-[256px] w-[354px]"
              aria-hidden="true"
            >
              <div className="absolute inset-[auto_auto_0_auto] h-[174px] w-[174px] bg-[var(--color-accent-pink)] opacity-50 blur-[75px]" />
              <div className="absolute inset-[0%_0%_auto_auto] h-[174px] w-[174px] bg-[var(--color-accent-blue)] opacity-50 blur-[100px] max-[991px]:h-[118px] max-[991px]:w-[118px] max-[575px]:h-[100px] max-[575px]:w-[100px]" />
              <div className="absolute inset-[-20%_auto_auto_0%] h-[174px] w-[174px] bg-[var(--color-accent-peach)] opacity-70 blur-[100px]" />
            </div>
          </div>
        </div>

        <div className="static h-[890px] w-full max-w-[570px] overflow-visible [perspective:700px] max-[991px]:h-[750px] max-[991px]:max-w-[460px] max-[575px]:h-[500px] max-[575px]:max-w-[310px]">
          <div
            className="relative will-change-[transform,opacity] [transform-style:preserve-3d] min-[992px]:[transform:translateX(-70%)_translateY(-690px)_rotateX(12deg)_rotateY(0.8deg)_rotateZ(-3deg)_scale(1)] min-[768px]:max-[991px]:[transform:translateX(-20%)_translateY(-840px)_rotateX(7deg)_rotateY(0.8deg)_rotateZ(-2.2deg)_scale(1)] max-[575px]:w-auto max-[575px]:opacity-100 max-[575px]:[transform:translateX(0%)_translateY(-720px)_rotateX(7deg)_rotateY(0deg)_rotateZ(0deg)_scale(1)]"
            data-anim="how-phone-mover"
          >
            <div
              className="absolute flex h-[1275px] w-[806px] items-center justify-center max-[991px]:h-[751.4px] max-[991px]:w-[475px] max-[575px]:h-[600px] max-[575px]:w-[360px]"
              data-anim="how-phone-assembly"
            >
              <img
                data-editable="home-how-hand-front"
                className="how-hand-front pointer-events-none absolute inset-[469px_auto_auto_86px] z-[3] h-[443px] w-full max-w-[201px] object-contain max-[991px]:inset-[400px_auto_auto_40px] max-[991px]:h-[261px] max-[575px]:inset-[223px_auto_auto_-24px] max-[575px]:h-[168px]"
                src="/assets/home/hand-front.webp"
                alt=""
              />

              <div className="absolute inset-[0_auto_auto_194px] z-[2] flex h-[874px] w-full max-w-[402px] items-start justify-center overflow-hidden rounded-[72px] bg-[var(--color-black)] p-[8px] [box-shadow:var(--shadow-phone-frame)] max-[991px]:inset-[140px_auto_auto_140px] max-[991px]:h-[515px] max-[991px]:max-w-[236px] max-[991px]:rounded-[42px] max-[991px]:p-[5px] max-[575px]:inset-[40px_auto_auto_80px] max-[575px]:h-[340px] max-[575px]:max-w-[160px] max-[575px]:rounded-[27.5px] max-[575px]:p-[4px]">
                <div className="relative z-[1] flex h-full w-full overflow-hidden rounded-[64px] bg-[linear-gradient(180deg,var(--color-phone-screen-top)_0%,var(--color-phone-screen-bottom)_100%)] max-[991px]:rounded-[37px] max-[575px]:rounded-[24.5px]">
                  <img
                    data-editable="home-how-screen-one"
                    className="relative z-[1] h-full w-full max-w-full object-fill"
                    src="/assets/home/screen-welcome-v3.webp"
                    alt="Glowingly welcome screen"
                  />
                  {OVERLAY_SCREENS.map((screen) => (
                    <img
                      key={screen.editable}
                      data-editable={screen.editable}
                      data-anim={screen.anim}
                      className="absolute inset-[0%_auto_auto_0%] z-[2] h-full w-full max-w-full object-fill opacity-0"
                      src={screen.src}
                      alt={screen.alt}
                    />
                  ))}
                </div>
                <div
                  className="absolute inset-[16px_auto_auto_auto] h-[18px] w-[18px] rounded-[27px] bg-[var(--color-black)] max-[991px]:h-[11px] max-[991px]:w-[11px] max-[575px]:inset-[10px_auto_auto_auto] max-[575px]:h-[7px] max-[575px]:w-[7px]"
                  aria-hidden="true"
                />
              </div>

              <img
                data-editable="home-how-hand-back"
                className="how-hand-back pointer-events-none absolute inset-[auto_41px_0%_65px] h-auto max-h-[988px] w-full max-w-[782px] max-[991px]:inset-[auto_auto_-100px_61px] max-[991px]:max-h-[582px] max-[991px]:max-w-[437px] max-[575px]:inset-[auto_auto_70px_auto] max-[575px]:max-h-none max-[575px]:max-w-[298px]"
                src="/assets/home/hand-back.webp"
                alt=""
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
