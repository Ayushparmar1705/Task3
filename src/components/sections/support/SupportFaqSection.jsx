import { FaqItem, FaqLayout } from '../../ui/Faq.jsx'

const HEADING_CLASS =
  'text-h2 text-gradient m-0 text-left leading-[1.5]! max-[991px]:max-w-[600px] max-[991px]:text-center! max-[991px]:leading-[1.5]! max-[991px]:tracking-[-4px]! max-[575px]:max-w-[500px] max-[575px]:leading-[1em]! max-[575px]:tracking-[-3px]!'

const QUESTION_CLASS =
  'text-p1-semibold m-0 tracking-[-0.36px] text-[var(--color-heading-accent)]'

const ANSWER_CLASS =
  'text-p2-regular mt-[21px] mb-0 text-[var(--color-paragraph)] max-[575px]:text-[14px]! max-[575px]:leading-[20px]!'

export default function SupportFaqSection() {
  return (
    <section
      className="py-[96px] max-[991px]:py-[72px] max-[575px]:py-[48px]"
      data-page-id="support"
      data-section-id="support-faq"
    >
      <FaqLayout
        heading={
          <h2 className={HEADING_CLASS} data-editable="support-page-faq-title">
            Frequently Asked Questions
          </h2>
        }
      >
        <FaqItem
          defaultOpen
          question={
            <p className={QUESTION_CLASS} data-editable="support-page-faq-q1">
              What is Glowingly and who is it for?
            </p>
          }
          answer={
            <p className={ANSWER_CLASS} data-editable="support-page-faq-a1">
              Glowingly is a gentle self-care app designed for anyone looking to build small,
              mindful habits. It’s ideal for people who want to improve their well-being without
              pressure.
            </p>
          }
        />

        <FaqItem
          question={
            <p className={QUESTION_CLASS} data-editable="support-page-faq-q2">
              Do I need to use it every day?
            </p>
          }
          answer={
            <p className={ANSWER_CLASS} data-editable="support-page-faq-a2">
              Glowingly is a gentle self-care app designed for anyone looking to build small,
              mindful habits. It’s ideal for people who want to improve their well-being without
              pressure.
            </p>
          }
        />

        <FaqItem
          defaultOpen
          question={
            <p className={QUESTION_CLASS} data-editable="support-page-faq-q3">
              Is my data safe with Glowingly?
            </p>
          }
          answer={
            <p className={ANSWER_CLASS} data-editable="support-page-faq-a3">
              Glowingly is a gentle self-care app designed for anyone looking to build small,
              mindful habits. It’s ideal for people who want to improve their well-being without
              pressure.
            </p>
          }
        />

        <FaqItem
          defaultOpen
          question={
            <p className={QUESTION_CLASS} data-editable="support-page-faq-q4">
              Is Glowingly free to use?
            </p>
          }
          answer={
            <p className={ANSWER_CLASS} data-editable="support-page-faq-a4">
              Glowingly is a gentle self-care app designed for anyone looking to build small,
              mindful habits. It’s ideal for people who want to improve their well-being without
              pressure.
            </p>
          }
        />

        <FaqItem
          defaultOpen
          question={
            <p className={QUESTION_CLASS} data-editable="support-page-faq-q5">
              Can I use Glowingly offline?
            </p>
          }
          answer={
            <p className={ANSWER_CLASS} data-editable="support-page-faq-a5">
              Glowingly is a gentle self-care app designed for anyone looking to build small,
              mindful habits. It’s ideal for people who want to improve their well-being without
              pressure.
            </p>
          }
        />

        <FaqItem
          defaultOpen
          question={
            <p className={QUESTION_CLASS} data-editable="support-page-faq-q6">
              What is Glowingly and who is it for?
            </p>
          }
          answer={
            <p className={ANSWER_CLASS} data-editable="support-page-faq-a6">
              Glowingly is a gentle self-care app designed for anyone looking to build small,
              mindful habits. It’s ideal for people who want to improve their well-being without
              pressure.
            </p>
          }
        />
      </FaqLayout>
    </section>
  )
}
