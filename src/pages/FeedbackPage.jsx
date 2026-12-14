import Container from '../components/ui/Container.jsx'
import FeedbackHeroSection from '../components/sections/feedback/FeedbackHeroSection.jsx'
import FeedbackReviewsSection from '../components/sections/feedback/FeedbackReviewsSection.jsx'

export default function FeedbackPage() {
  return (
    <div className="relative z-[1] overflow-clip pt-[132px] pb-[96px]" data-page-id="feedback">
      <Container>
        <FeedbackHeroSection />
        <FeedbackReviewsSection />
      </Container>
    </div>
  )
}
