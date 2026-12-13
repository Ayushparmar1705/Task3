import Container from '../../ui/Container.jsx'

const ITEM_CLASS =
  'm-0 flex w-full flex-col items-start gap-[18px] max-[991px]:gap-[12.73px] max-[575px]:gap-[7.58px]'

const HEADING_CLASS =
  'text-h4 m-0 font-semibold tracking-[-1px] text-[var(--color-heading-accent)]'

const BODY_CLASS =
  'text-p2-medium m-0 w-full text-[var(--color-text-soft)] max-[991px]:text-[14px]! max-[575px]:text-[13px]!'

export default function TermsContentSection() {
  return (
    <section
      className="m-0 p-0"
      data-page-id="terms"
      data-section-id="terms-content"
    >
      <Container>
        <div className="mx-auto my-0 flex w-[766px] flex-col items-start gap-[48px] rounded-[24px] bg-[var(--color-surface-glass)] p-[48px] backdrop-blur-[12px] max-[991px]:w-full max-[991px]:max-w-full max-[991px]:gap-[33.94px] max-[575px]:gap-[20.21px]">
          <div className={ITEM_CLASS}>
            <h3 className={HEADING_CLASS} data-editable="terms-page-item-1-title">
              1. Acceptance of Terms
            </h3>
            <p className={BODY_CLASS} data-editable="terms-page-item-1-body">
              By downloading or using Glowingly, you agree to be bound by these Terms of Service. If
              you do not agree, please do not use the app.
            </p>
          </div>

          <div className={ITEM_CLASS}>
            <h3 className={HEADING_CLASS} data-editable="terms-page-item-2-title">
              2. Use of the App
            </h3>
            <p className={BODY_CLASS} data-editable="terms-page-item-2-body">
              Glowingly is intended for personal, non-commercial use only. You must be at least 13
              years old (or the legal age in your country) to use the app.
            </p>
          </div>

          <div className={ITEM_CLASS}>
            <h3 className={HEADING_CLASS} data-editable="terms-page-item-4-title">
              4. Subscription &amp; Billing
            </h3>
            <p className={BODY_CLASS} data-editable="terms-page-item-4-body">
              Glowingly offers both free and premium plans. Subscriptions will auto-renew unless
              canceled before the end of the billing cycle. You can manage or cancel your
              subscription through your device&apos;s app store.
            </p>
          </div>

          <div className={ITEM_CLASS}>
            <h3 className={HEADING_CLASS} data-editable="terms-page-item-5-title">
              5. User Accounts
            </h3>
            <p className={BODY_CLASS} data-editable="terms-page-item-5-body">
              You are responsible for maintaining the confidentiality of your account information and
              for all activities that occur under your account.
            </p>
          </div>

          <div className={ITEM_CLASS}>
            <h3 className={HEADING_CLASS} data-editable="terms-page-item-6-title">
              6. User Content
            </h3>
            <p className={BODY_CLASS} data-editable="terms-page-item-6-body">
              You retain ownership of any content you create and share using Glowingly, but grant us
              a license to use, reproduce, and adapt it.
            </p>
          </div>

          <div className={ITEM_CLASS}>
            <h3 className={HEADING_CLASS} data-editable="terms-page-item-7-title">
              7. Privacy Policy
            </h3>
            <p className={BODY_CLASS} data-editable="terms-page-item-7-body">
              Your privacy is important to us. Please review our Privacy Policy to learn about how
              we collect, use, and protect your information.
            </p>
          </div>

          <div className={ITEM_CLASS}>
            <h3 className={HEADING_CLASS} data-editable="terms-page-item-8-title">
              8. Termination
            </h3>
            <p className={BODY_CLASS} data-editable="terms-page-item-8-body">
              We reserve the right to suspend or terminate your access to Glowingly at any time,
              without notice, for conduct that we believe violates these Terms.
            </p>
          </div>

          <div className={ITEM_CLASS}>
            <h3 className={HEADING_CLASS} data-editable="terms-page-item-9-title">
              9. Limitation of Liability
            </h3>
            <p className={BODY_CLASS} data-editable="terms-page-item-9-body">
              In no event shall Glowingly be liable for any indirect, incidental, or consequential
              damages arising out of your use of the app.
            </p>
          </div>

          <div className={ITEM_CLASS}>
            <h3 className={HEADING_CLASS} data-editable="terms-page-item-10-title">
              10. Governing Law
            </h3>
            <p className={BODY_CLASS} data-editable="terms-page-item-10-body">
              These Terms shall be governed by and construed in accordance with the laws of the
              jurisdiction in which Glowingly operates.
            </p>
          </div>

          <div className={ITEM_CLASS}>
            <h3 className={HEADING_CLASS} data-editable="terms-page-item-11-title">
              11. Changes to Terms
            </h3>
            <p className={BODY_CLASS} data-editable="terms-page-item-11-body">
              We may modify these Terms at any time. Your continued use of the app after any changes
              indicates your acceptance of the new Terms.
            </p>
          </div>

          <div className={ITEM_CLASS}>
            <h3 className={HEADING_CLASS} data-editable="terms-page-item-12-title">
              12. Contact Us
            </h3>
            <p className={BODY_CLASS} data-editable="terms-page-item-12-body">
              If you have any questions about these Terms, please contact us at
              support@glowinglyapp.com.
            </p>
          </div>
        </div>
      </Container>
    </section>
  )
}
