import { useState } from 'react'
import Container from '../../ui/Container.jsx'
import {
  CommunityIcon,
  DiscordSocialIcon,
  FacebookSocialIcon,
  LinkedInSocialIcon,
  SupportMailIcon,
  SupportPhoneIcon,
  XSocialIcon,
} from '../../ui/Icons.jsx'

const FIELD_INPUT_CLASS =
  'box-border flex h-[38px] w-full flex-1 items-center rounded-[12px] border-2 border-solid border-[var(--color-border-card)] bg-[var(--color-background-transparent)] px-[14px] py-[5px] text-[16px] leading-[1.4em] font-medium text-[var(--color-paragraph)] transition-colors outline-none placeholder:text-[var(--color-paragraph)] focus:border-[var(--color-border-icon)] max-[991px]:text-[14px] max-[575px]:h-[48px] max-[575px]:min-h-[48px]'

const SOCIAL_TILE_CLASS =
  'm-0 flex h-[64px] flex-1 items-center justify-center rounded-[12px] bg-[var(--color-surface-glass)] text-[var(--color-heading-accent)] no-underline transition-colors duration-300 ease-in-out hover:bg-[rgba(166,148,220,0.5)] max-[991px]:gap-[7.07px] max-[575px]:gap-[4.21px]'

export default function SupportHeroAndContactSection({ onNavigate }) {
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    subject: '',
    topic: '1',
    message: '',
  })
  const [submitStatus, setSubmitStatus] = useState('idle')

  const handleFieldChange = (event) => {
    const { name, value } = event.target
    setFormState((prev) => ({ ...prev, [name]: value }))
    if (submitStatus !== 'idle') {
      setSubmitStatus('idle')
    }
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    if (!formState.email.trim()) {
      setSubmitStatus('error')
      return
    }
    setSubmitStatus('success')
  }

  return (
    <section
      className="relative z-1 flex w-full items-center justify-center overflow-visible pt-[196px] pb-[96px] max-[991px]:pt-[110px] max-[991px]:pb-[72px] max-[575px]:pt-[110px] max-[575px]:pb-[32px]"
      data-page-id="support"
      data-section-id="support-hero"
    >
      <Container>
        <div className="relative z-1 mx-auto mb-[64px] flex max-w-[560px] flex-col items-center justify-center gap-y-[32px] text-center max-[991px]:max-w-[425px] max-[575px]:mb-[48px] max-[575px]:max-w-[290px]">
          <div className="flex items-center justify-center gap-[10px] rounded-[100px] border border-[var(--color-border-card)] bg-[linear-gradient(96deg,rgba(151,212,255,0.20)_7.9%,rgba(255,188,146,0.20)_50.19%,rgba(244,127,255,0.20)_92.7%)] px-[16px] py-[6px] text-[16px] leading-[1.4em] font-semibold text-[var(--color-text)] max-[575px]:text-[14px]">
            <p className="m-0" data-editable="support-page-hero-badge">
              Support
            </p>
          </div>

          <h1
            className="text-h1 text-gradient m-0 text-center! leading-[1em]! max-[991px]:max-w-[600px] max-[991px]:tracking-[-4px]! max-[575px]:max-w-[500px] max-[575px]:tracking-[-3px]!"
            data-editable="support-page-hero-title"
          >
            We’re Here to Help You!
          </h1>

          <div
            className="pointer-events-none absolute -bottom-[140px] left-0 -z-1 h-[256px] w-[354px]"
            aria-hidden="true"
          >
            <div className="absolute top-0 left-0 h-[174px] w-[174px] shrink-0 bg-[var(--color-accent-pink)] opacity-50 blur-[100px] max-[575px]:h-[100px] max-[575px]:w-[100px]" />
            <div className="absolute top-[30%] right-0 h-[174px] w-[174px] shrink-0 bg-[var(--color-accent-pink)] opacity-50 blur-[100px] max-[991px]:h-[118px] max-[991px]:w-[118px] max-[575px]:h-[100px] max-[575px]:w-[100px]" />
            <div className="absolute top-0 right-0 h-[174px] w-[174px] shrink-0 bg-[var(--color-accent-blue)] opacity-50 blur-[100px] max-[991px]:h-[118px] max-[991px]:w-[118px] max-[575px]:h-[100px] max-[575px]:w-[100px]" />
            <div className="absolute top-0 left-[35%] h-[174px] w-[174px] shrink-0 bg-[var(--color-accent-peach)] opacity-50 blur-[100px] max-[991px]:h-[118px] max-[991px]:w-[118px] max-[575px]:h-[100px] max-[575px]:w-[100px]" />
          </div>

          <p
            className="text-p2-medium m-0 max-w-[562px] text-[var(--color-paragraph)] max-[991px]:text-[14px]!"
            data-editable="support-page-hero-subtitle"
          >
            Whether you have a question, ran into a glitch, or just want to share feedback — we’re
            all ears. Let’s get you what you need.
          </p>
        </div>

        <div className="relative z-2 m-0 flex w-full max-w-[1158px] items-start gap-[18px] max-[991px]:max-w-full max-[991px]:flex-wrap max-[991px]:gap-[12.73px] max-[575px]:gap-[7.58px]">
          <form
            name="Contact"
            noValidate
            onSubmit={handleSubmit}
            className="relative m-0 flex w-full flex-[1_0_0px] flex-col self-stretch rounded-[24px] bg-[var(--color-surface-glass)] p-[32px] backdrop-blur-[12px] max-[991px]:flex-none max-[575px]:p-[24px]"
          >
            <div className="mb-[64px] max-[575px]:mb-[48px]">
              <h2
                className="text-h3 m-0 text-[var(--color-heading-accent)]"
                data-editable="support-page-form-title"
              >
                Contact Our Team
              </h2>
            </div>

            <div className="mb-[24px] flex gap-x-[24px] gap-y-[20px] max-[575px]:flex-col max-[575px]:gap-y-[16px]">
              <input
                type="text"
                name="name"
                value={formState.name}
                onChange={handleFieldChange}
                placeholder="Name"
                aria-label="Name"
                className={FIELD_INPUT_CLASS}
                data-editable="support-page-form-name"
              />
              <input
                type="email"
                name="email"
                required
                value={formState.email}
                onChange={handleFieldChange}
                placeholder="Email"
                aria-label="Email"
                className={FIELD_INPUT_CLASS}
                data-editable="support-page-form-email"
              />
            </div>

            <div className="mb-[24px] flex gap-x-[24px] gap-y-[20px] max-[575px]:flex-col max-[575px]:gap-y-[16px]">
              <input
                type="text"
                name="subject"
                value={formState.subject}
                onChange={handleFieldChange}
                placeholder="Subject"
                aria-label="Subject"
                className={FIELD_INPUT_CLASS}
                data-editable="support-page-form-subject"
              />
              <select
                name="topic"
                value={formState.topic}
                onChange={handleFieldChange}
                aria-label="Topic"
                className="box-border flex h-[38px] w-full flex-1 items-center rounded-[12px] border border-solid border-[var(--color-border-card)] bg-[var(--color-background-transparent)] px-[14px] py-[5px] text-[16px] font-medium text-[var(--color-paragraph)] transition-colors outline-none focus:border-[var(--color-border-icon)] max-[991px]:text-[14px] max-[575px]:h-[48px] max-[575px]:min-h-[48px]"
                data-editable="support-page-form-topic"
              >
                <option value="1" className="bg-[var(--color-surface)] text-[var(--color-text)]">
                  Support
                </option>
                <option value="2" className="bg-[var(--color-surface)] text-[var(--color-text)]">
                  Package
                </option>
                <option value="3" className="bg-[var(--color-surface)] text-[var(--color-text)]">
                  Query
                </option>
              </select>
            </div>

            <div className="m-0 flex w-full flex-col">
              <textarea
                name="message"
                value={formState.message}
                onChange={handleFieldChange}
                placeholder="Start writing here"
                aria-label="Message"
                className="box-border flex h-[140px] min-h-[140px] w-full max-w-full min-w-full resize-y rounded-[12px] border border-solid border-[var(--color-border-card)] bg-transparent px-[14px] pt-[8px] pb-[5px] text-[16px] leading-[1.4em] font-medium text-[var(--color-paragraph)] outline-none placeholder:text-[var(--color-paragraph)] focus:border-[var(--color-border-icon)] max-[991px]:text-[14px]"
                data-editable="support-page-form-message"
              />
            </div>

            {submitStatus === 'success' && (
              <div
                role="status"
                className="mt-[13px] rounded-[12px] border border-[var(--color-border-card)] bg-[rgba(148,237,170,0.28)] px-[14px] py-[8px] text-center text-[14px] leading-[22px] font-medium text-[rgba(79,234,94,0.80)]"
              >
                <p className="m-0" data-editable="support-page-form-success">
                  We received your message! We will respond within 48 hours.
                </p>
              </div>
            )}

            {submitStatus === 'error' && (
              <div
                role="alert"
                className="mt-[13px] rounded-[12px] border border-[var(--color-border-card)] bg-[rgba(255,69,73,1)] px-[14px] py-[8px] text-center text-[14px] leading-[22px] font-medium text-[rgba(255,255,255,0.9)]"
              >
                <p className="m-0" data-editable="support-page-form-error">
                  Please enter your email address before sending.
                </p>
              </div>
            )}

            <p className="text-p2-regular mt-[13px] mb-[18px] text-center font-normal text-[var(--color-paragraph)] max-[991px]:text-[14px]">
              <span data-editable="support-page-form-terms-prefix">
                By clicking Agree &amp; Send you are agreeing with our{' '}
              </span>
              <a
                href="/terms-service/"
                className="font-medium text-[var(--color-heading-accent)] underline"
                data-editable="support-page-form-terms-link"
                onClick={(event) => {
                  onNavigate?.(event, '/terms-service/')
                }}
              >
                Terms of Service
              </a>
            </p>

            <button
              type="submit"
              className="m-0 flex min-h-[48px] w-full cursor-pointer items-center justify-center gap-x-[16px] rounded-[100px] border border-[var(--color-border-subtle)] bg-[var(--color-surface-glass)] px-[24px] py-[14px] font-[var(--font-button)] text-[18px] leading-[1em] font-semibold text-[var(--color-text)] backdrop-blur-[12px] transition-colors duration-300 ease-in-out hover:bg-[var(--color-text)] hover:text-[var(--color-black)]"
            >
              <span className="m-0" data-editable="support-page-form-submit">
                Send Message
              </span>
            </button>
          </form>

          <div className="relative m-0 flex w-[472px] shrink-0 flex-col items-start gap-[48px] self-start rounded-[24px] bg-[var(--color-surface-glass)] p-[32px] backdrop-blur-[12px] max-[991px]:w-full max-[991px]:max-w-full max-[991px]:gap-[33.94px] max-[991px]:self-stretch max-[575px]:gap-[20.21px]">
            <div className="m-0 flex flex-col items-start gap-[8px] max-[991px]:grid max-[991px]:w-full max-[991px]:flex-none max-[991px]:grid-cols-2 max-[991px]:[grid-template-rows:minmax(75px,1fr)] max-[991px]:items-center max-[991px]:gap-x-[8px] max-[991px]:gap-y-[5.66px] max-[575px]:grid-cols-1 max-[575px]:gap-[3.37px]">
              <a
                href="#community"
                onClick={(event) => event.preventDefault()}
                className="m-0 flex items-center justify-center gap-[10px] rounded-[12px] bg-[var(--color-surface-glass)] font-normal no-underline transition-colors duration-300 ease-in-out hover:bg-[rgba(166,148,220,0.5)] max-[991px]:h-[136px] max-[991px]:w-full max-[991px]:flex-wrap max-[991px]:gap-[7.07px] max-[575px]:gap-[4.21px]"
              >
                <div className="relative m-0 h-[28px] w-[28px] shrink-0 overflow-hidden">
                  <CommunityIcon className="absolute top-[3px] left-[2px] h-[22.002px] w-[24.003px]" />
                </div>
                <p
                  className="text-p1-semibold m-0 text-[var(--color-accent-peach)] max-[575px]:text-[16px]!"
                  data-editable="support-page-community-title"
                >
                  Join our community
                </p>
              </a>

              <div className="grid w-full grid-cols-2 grid-rows-[minmax(auto,1fr)] gap-[8px]">
                <a
                  href="#social-x"
                  aria-label="Follow Glowingly on X"
                  onClick={(event) => event.preventDefault()}
                  className={SOCIAL_TILE_CLASS}
                  data-editable="support-page-social-x"
                >
                  <div className="relative h-[24px] w-[24px] overflow-hidden">
                    <XSocialIcon className="absolute top-[1.12px] left-0 h-[21.75px] w-[24px]" />
                  </div>
                </a>

                <a
                  href="#social-linkedin"
                  aria-label="Connect with Glowingly on LinkedIn"
                  onClick={(event) => event.preventDefault()}
                  className={SOCIAL_TILE_CLASS}
                  data-editable="support-page-social-linkedin"
                >
                  <div className="relative h-[24px] w-[24px] overflow-hidden">
                    <LinkedInSocialIcon className="absolute top-[3px] left-[3px] h-[18px] w-[18px]" />
                  </div>
                </a>

                <a
                  href="#social-facebook"
                  aria-label="Follow Glowingly on Facebook"
                  onClick={(event) => event.preventDefault()}
                  className={SOCIAL_TILE_CLASS}
                  data-editable="support-page-social-facebook"
                >
                  <div className="relative h-[24px] w-[24px] overflow-hidden">
                    <FacebookSocialIcon className="absolute top-[2px] left-[2px] h-[19.95px] w-[20px]" />
                  </div>
                </a>

                <a
                  href="#social-discord"
                  aria-label="Join Glowingly on Discord"
                  onClick={(event) => event.preventDefault()}
                  className={SOCIAL_TILE_CLASS}
                  data-editable="support-page-social-discord"
                >
                  <div className="relative h-[24px] w-[24px] overflow-hidden">
                    <DiscordSocialIcon className="absolute top-[4px] left-[1.5px] h-[16.004px] w-[21px]" />
                  </div>
                </a>
              </div>
            </div>

            <div className="m-0 flex w-full flex-col items-start gap-[18px] max-[991px]:gap-[12.73px] max-[575px]:gap-[7.58px]">
              <h3
                className="text-h4 m-0 font-semibold tracking-[-1px] text-[var(--color-heading-accent)]"
                data-editable="support-page-direct-title"
              >
                Reach Out Directly
              </h3>

              <div className="m-0 flex w-full items-start gap-[24px] max-[991px]:gap-[16.97px] max-[575px]:flex-col">
                <div className="m-0 flex flex-1 flex-col items-start gap-y-[1px]">
                  <div className="flex items-center gap-x-[8px]">
                    <div className="relative h-[24px] w-[24px] shrink-0 overflow-hidden">
                      <SupportPhoneIcon className="absolute top-[3.01px] left-[3.03px] h-[17.96px] w-[17.96px]" />
                    </div>
                    <p
                      className="text-p2-semibold m-0 text-[var(--color-text)] max-[575px]:text-[13px]!"
                      data-editable="support-page-call-label"
                    >
                      Call Us
                    </p>
                  </div>
                  <p
                    className="text-p2-regular m-0 text-[var(--color-paragraph)] max-[575px]:text-[13px]!"
                    data-editable="support-page-call-value"
                  >
                    +1234567890
                  </p>
                </div>

                <div className="m-0 flex flex-1 flex-col items-start gap-y-[1px]">
                  <div className="flex items-center gap-x-[8px]">
                    <div className="relative h-[24px] w-[24px] shrink-0 overflow-hidden">
                      <SupportMailIcon className="absolute top-[2.75px] left-[2px] h-[18.5px] w-[20px]" />
                    </div>
                    <p
                      className="text-p2-semibold m-0 text-[var(--color-text)] max-[575px]:text-[13px]!"
                      data-editable="support-page-email-label"
                    >
                      Email Us
                    </p>
                  </div>
                  <p
                    className="text-p2-regular m-0 text-[var(--color-paragraph)] max-[575px]:text-[13px]!"
                    data-editable="support-page-email-value"
                  >
                    support@glowingly.com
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
