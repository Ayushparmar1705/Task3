import Container from '../../ui/Container.jsx'
import {
  PartnerCubeIcon,
  PartnerIpsumIcon,
  PartnerLotusIcon,
  PartnerMonogramIcon,
  PartnerSparkIcon,
  PartnerStripesIcon,
} from '../../ui/Icons.jsx'

function PartnerLogosStrip({ isClone = false }) {
  return (
    <ul
      className="m-0 flex shrink-0 list-none flex-row items-center gap-[60px] p-0"
      aria-hidden={isClone || undefined}
      data-anim={isClone ? 'about-partners-clone' : 'about-partners-canonical'}
    >
      <li className="flex w-full flex-col items-center justify-center">
        <PartnerLotusIcon className="h-[45px] max-h-[45px] w-auto max-w-none" />
      </li>
      <li className="flex w-full flex-col items-center justify-center">
        <PartnerStripesIcon className="h-[28px] max-h-[45px] w-auto max-w-none" />
      </li>
      <li className="flex w-full flex-col items-center justify-center">
        <PartnerCubeIcon className="h-[41px] max-h-[45px] w-auto max-w-none" />
      </li>
      <li className="flex w-full flex-col items-center justify-center">
        <PartnerMonogramIcon className="h-[37px] max-h-[45px] w-auto max-w-none" />
      </li>
      <li className="flex w-full flex-col items-center justify-center">
        <PartnerSparkIcon className="h-[45px] max-h-[45px] w-auto max-w-none" />
      </li>
      <li className="flex w-full flex-col items-center justify-center">
        <PartnerIpsumIcon className="h-[28px] max-h-[45px] w-auto max-w-none" />
      </li>
    </ul>
  )
}

export default function AboutPartnersSection() {
  return (
    <section
      className="py-[96px] max-[991px]:py-[72px] max-[575px]:py-[48px]"
      data-page-id="about"
      data-section-id="about-partners"
    >
      <Container>
        <div className="flex flex-col items-center justify-center gap-y-[32px]">
          <div className="flex items-center justify-center rounded-full border border-[var(--color-border-card)] bg-[linear-gradient(96deg,var(--color-badge-blue)_7.9%,var(--color-badge-peach)_50.19%,var(--color-badge-pink)_92.7%)] px-4 py-[6px]">
            <p
              className="text-p2-semibold m-0 text-[var(--color-text)] max-[575px]:text-[14px]!"
              data-editable="about-page-partners-badge"
            >
              Our Partners
            </p>
          </div>

          <div
            className="flex min-h-[152px] w-full flex-row items-center justify-start overflow-hidden rounded-[12px] bg-[var(--color-surface-glass)] py-[48px]"
            data-anim="about-partners-marquee"
          >
            <div
              className="flex min-w-full cursor-grab touch-pan-y select-none flex-row items-center justify-start gap-[60px] will-change-transform max-[991px]:min-w-[150%] max-[575px]:min-w-[200%]"
              data-anim="about-partners-track"
            >
              <PartnerLogosStrip />
              <PartnerLogosStrip isClone />
              <PartnerLogosStrip isClone />
              <PartnerLogosStrip isClone />
            </div>
          </div>
        </div>
      </Container>
    </section>
  )
}
