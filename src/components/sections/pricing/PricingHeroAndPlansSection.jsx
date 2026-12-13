import { useState } from 'react'
import Container from '../../ui/Container.jsx'
import { PricingCheckIcon, PricingCrossIcon } from '../../ui/Icons.jsx'

function PlanFeatureRow({ included, children }) {
  return (
    <div className="mb-[2px] flex w-full items-center gap-x-[10px] gap-y-[8px] max-[991px]:max-w-full max-[991px]:flex-wrap max-[991px]:gap-[4.24px] max-[575px]:gap-[2.53px]">
      {included ? (
        <PricingCheckIcon className="h-[11.23px] w-[15.46px] shrink-0" />
      ) : (
        <PricingCrossIcon className="h-[11.23px] w-[15.46px] shrink-0" />
      )}
      {children}
    </div>
  )
}

export default function PricingHeroAndPlansSection() {
  const [billingCycle, setBillingCycle] = useState('monthly')

  return (
    <section
      className="relative z-1 flex w-full items-center justify-center overflow-visible pt-[196px] pb-[96px] max-[991px]:pt-[110px] max-[991px]:pb-[72px] max-[575px]:pt-[110px] max-[575px]:pb-[32px]"
      data-page-id="pricing"
      data-section-id="pricing-hero"
    >
      <Container>
        <div className="relative z-1 mx-auto mb-[64px] flex max-w-[640px] flex-col items-center justify-center gap-y-[32px] text-center max-[991px]:max-w-[562px] max-[575px]:mb-[52px] max-[575px]:max-w-[380px]">
          <div className="flex items-center justify-center gap-[10px] rounded-[100px] border border-[var(--color-border-card)] bg-[linear-gradient(96deg,rgba(151,212,255,0.20)_7.9%,rgba(255,188,146,0.20)_50.19%,rgba(244,127,255,0.20)_92.7%)] px-[16px] py-[6px] text-[16px] leading-[1.4em] font-semibold text-[var(--color-text)] max-[575px]:text-[14px]">
            <p className="m-0" data-editable="pricing-page-hero-badge">
              Pricing
            </p>
          </div>

          <h1
            className="text-h1 text-gradient m-0 text-center! leading-[1em]! max-[991px]:max-w-[600px] max-[991px]:tracking-[-4px]! max-[575px]:max-w-[500px] max-[575px]:tracking-[-3px]!"
            data-editable="pricing-page-hero-title"
          >
            Fair Pricing for a Calmer You
          </h1>

          <div
            className="pointer-events-none absolute top-0 right-0 -z-1 h-[256px] w-[354px]"
            aria-hidden="true"
          >
            <div className="absolute top-0 left-0 h-[174px] w-[174px] shrink-0 bg-[var(--color-accent-pink)] opacity-50 blur-[100px] max-[575px]:h-[100px] max-[575px]:w-[100px]" />
            <div className="absolute top-[30%] right-0 h-[174px] w-[174px] shrink-0 bg-[var(--color-accent-pink)] opacity-50 blur-[100px] max-[991px]:h-[118px] max-[991px]:w-[118px] max-[575px]:h-[100px] max-[575px]:w-[100px]" />
            <div className="absolute top-0 right-0 h-[174px] w-[174px] shrink-0 bg-[var(--color-accent-blue)] opacity-50 blur-[100px] max-[991px]:h-[118px] max-[991px]:w-[118px] max-[575px]:h-[100px] max-[575px]:w-[100px]" />
            <div className="absolute top-0 left-[35%] h-[174px] w-[174px] shrink-0 bg-[var(--color-accent-peach)] opacity-50 blur-[100px] max-[991px]:h-[118px] max-[991px]:w-[118px] max-[575px]:h-[100px] max-[575px]:w-[100px]" />
          </div>

          <p
            className="text-p2-medium m-0 max-w-[562px] text-[var(--color-paragraph)] min-[992px]:max-w-[535px] max-[991px]:text-[14px]!"
            data-editable="pricing-page-hero-subtitle"
          >
            Start for free. Upgrade only when you&apos;re ready. No ads. No pressure. Just simple
            tools to support your self-care.
          </p>
        </div>

        <div className="flex flex-col items-center justify-center" data-section-id="pricing-plans">
          <div
            role="tablist"
            aria-label="Billing cycle"
            className="mb-[32px] flex items-center justify-center gap-[4px] rounded-[50px] bg-[var(--color-surface-glass)] p-[4px] max-[575px]:w-full"
          >
            <button
              type="button"
              role="tab"
              aria-selected={billingCycle === 'monthly'}
              onClick={() => setBillingCycle('monthly')}
              className={`flex h-[48px] cursor-pointer items-center justify-center gap-[16px] rounded-[52px] border px-[24px] py-[20px] backdrop-blur-[12px] transition-all duration-300 ease-in-out max-[575px]:w-full ${
                billingCycle === 'monthly'
                  ? 'w-full border-[var(--color-border-subtle)] bg-[var(--color-surface-glass)]'
                  : 'border-transparent bg-transparent hover:w-full hover:border-[var(--color-border-subtle)]'
              }`}
            >
              <span
                className="text-p2-regular m-0 text-[var(--color-text)]"
                data-editable="pricing-page-toggle-monthly"
              >
                Monthly
              </span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={billingCycle === 'yearly'}
              onClick={() => setBillingCycle('yearly')}
              className={`flex h-[48px] cursor-pointer items-center justify-center gap-[16px] rounded-[52px] border px-[24px] py-[20px] backdrop-blur-[12px] transition-all duration-300 ease-in-out max-[575px]:w-full ${
                billingCycle === 'yearly'
                  ? 'w-full border-[var(--color-border-subtle)] bg-[var(--color-surface-glass)]'
                  : 'border-transparent bg-transparent hover:w-full hover:border-[var(--color-border-subtle)]'
              }`}
            >
              <span
                className="text-p2-regular m-0 text-[var(--color-text)]"
                data-editable="pricing-page-toggle-yearly"
              >
                Yearly
              </span>
            </button>
          </div>

          <div className="w-full">
            {billingCycle === 'monthly' ? (
              <div
                role="tabpanel"
                aria-label="Monthly plans"
                className="grid grid-cols-3 gap-x-[18px] gap-y-[16px] max-[991px]:gap-x-[8px] max-[575px]:grid-cols-1 max-[575px]:gap-y-[8px]"
              >
                {/* Monthly Free Plan */}
                <div className="flex flex-col justify-start rounded-[24px] bg-[var(--color-surface-glass)] p-[32px] max-[991px]:p-[24px]">
                  <div className="mb-[2px] flex items-start justify-between">
                    <h3
                      className="text-card-title m-0 font-semibold! tracking-[-1px]! text-[var(--color-heading-accent)] max-[991px]:tracking-[0px]!"
                      data-editable="pricing-page-m-free-title"
                    >
                      Free
                    </h3>
                  </div>
                  <p
                    className="text-p2-regular m-0 text-[var(--color-paragraph)] max-[575px]:text-[14px]!"
                    data-editable="pricing-page-m-free-subtitle"
                  >
                    Perfect for getting started
                  </p>
                  <div className="mt-[18px] flex w-full items-end gap-[6px] max-[991px]:max-w-full max-[991px]:flex-wrap max-[991px]:gap-[4.24px] max-[575px]:gap-[2.53px]">
                    <p
                      className="text-numbers m-0 leading-[1em]! text-[var(--color-text)]"
                      data-editable="pricing-page-m-free-price"
                    >
                      $0.00
                    </p>
                    <div className="mb-[10px] flex items-center justify-center gap-[10px] p-0 max-[991px]:mb-[6px] max-[991px]:gap-[7.07px] max-[575px]:gap-[4.21px]">
                      <p
                        className="text-p2-medium m-0 text-[var(--color-paragraph)] max-[991px]:text-[14px]!"
                        data-editable="pricing-page-m-free-period"
                      >
                        /month
                      </p>
                    </div>
                  </div>
                  <div className="my-[32px] flex w-full flex-col items-start gap-y-[2px]">
                    <PlanFeatureRow included>
                      <p
                        className="text-p2-regular m-0 flex-1 text-[var(--color-text)] max-[991px]:flex-wrap max-[575px]:text-[13px]!"
                        data-editable="pricing-page-m-free-f1"
                      >
                        Daily check-ins
                      </p>
                    </PlanFeatureRow>
                    <PlanFeatureRow included>
                      <p
                        className="text-p2-regular m-0 flex-1 text-[var(--color-text)] max-[991px]:flex-wrap max-[575px]:text-[13px]!"
                        data-editable="pricing-page-m-free-f2"
                      >
                        Habit tracker
                      </p>
                    </PlanFeatureRow>
                    <PlanFeatureRow included>
                      <p
                        className="text-p2-regular m-0 flex-1 text-[var(--color-text)] max-[991px]:flex-wrap max-[575px]:text-[13px]!"
                        data-editable="pricing-page-m-free-f3"
                      >
                        Gentle reminders
                      </p>
                    </PlanFeatureRow>
                    <PlanFeatureRow included>
                      <p
                        className="text-p2-regular m-0 flex-1 text-[var(--color-text)] max-[991px]:flex-wrap max-[575px]:text-[13px]!"
                        data-editable="pricing-page-m-free-f4"
                      >
                        Progress calendar
                      </p>
                    </PlanFeatureRow>
                    <PlanFeatureRow included>
                      <p
                        className="text-p2-regular m-0 flex-1 text-[var(--color-text)] max-[991px]:flex-wrap max-[575px]:text-[13px]!"
                        data-editable="pricing-page-m-free-f5"
                      >
                        Light mode + dark mode
                      </p>
                    </PlanFeatureRow>
                    <PlanFeatureRow included={false}>
                      <p
                        className="text-p2-regular m-0 flex-1 text-[var(--color-text)] max-[991px]:flex-wrap max-[575px]:text-[13px]!"
                        data-editable="pricing-page-m-free-f6"
                      >
                        No backup and sync
                      </p>
                    </PlanFeatureRow>
                    <PlanFeatureRow included={false}>
                      <p
                        className="text-p2-regular m-0 flex-1 text-[var(--color-text)] max-[991px]:flex-wrap max-[575px]:text-[13px]!"
                        data-editable="pricing-page-m-free-f7"
                      >
                        No web access
                      </p>
                    </PlanFeatureRow>
                    <PlanFeatureRow included={false}>
                      <p
                        className="text-p2-regular m-0 flex-1 text-[var(--color-text)] max-[991px]:flex-wrap max-[575px]:text-[13px]!"
                        data-editable="pricing-page-m-free-f8"
                      >
                        No AI tool
                      </p>
                    </PlanFeatureRow>
                  </div>
                  <div className="mt-auto flex flex-col gap-y-[8px]">
                    <a
                      href="#download"
                      onClick={(e) => e.preventDefault()}
                      style={{ fontFamily: 'var(--font-button)' }}
                      className="flex min-h-[48px] cursor-pointer items-center justify-center gap-[16px] rounded-[52px] border border-[var(--color-border-subtle)] bg-[var(--color-surface-glass)] px-[24px] py-[14px] text-[18px] leading-[1.4em] font-semibold text-[var(--color-text)] no-underline backdrop-blur-[12px] transition-colors duration-300 ease-in-out hover:bg-[var(--color-text)] hover:text-[var(--color-background)]"
                    >
                      <span className="m-0 leading-[1.4em]" data-editable="pricing-page-m-free-cta">
                        Get Free
                      </span>
                    </a>
                  </div>
                </div>

                {/* Monthly Starter Plan */}
                <div className="flex flex-col justify-start rounded-[24px] bg-[var(--color-surface-glass)] p-[32px] max-[991px]:p-[24px]">
                  <div className="mb-[2px] flex items-start justify-between">
                    <h3
                      className="text-card-title m-0 font-semibold! tracking-[-1px]! text-[var(--color-heading-accent)] max-[991px]:tracking-[0px]!"
                      data-editable="pricing-page-m-starter-title"
                    >
                      Starter
                    </h3>
                    <div className="flex items-center justify-center gap-[10px] rounded-[6px] bg-[var(--color-surface-glass)] px-[6px] py-0">
                      <p
                        className="text-p2-semibold text-gradient m-0 max-[991px]:leading-[20px]!"
                        data-editable="pricing-page-m-starter-badge"
                      >
                        20% off
                      </p>
                    </div>
                  </div>
                  <p
                    className="text-p2-regular m-0 text-[var(--color-paragraph)] max-[575px]:text-[14px]!"
                    data-editable="pricing-page-m-starter-subtitle"
                  >
                    Perfect for getting started
                  </p>
                  <div className="mt-[18px] flex w-full items-end gap-[6px] max-[991px]:max-w-full max-[991px]:flex-wrap max-[991px]:gap-[4.24px] max-[575px]:gap-[2.53px]">
                    <p
                      className="text-numbers m-0 leading-[1em]! text-[var(--color-text)]"
                      data-editable="pricing-page-m-starter-price"
                    >
                      $3.99
                    </p>
                    <div className="mb-[10px] flex items-center justify-center gap-[10px] p-0 max-[991px]:mb-[6px] max-[991px]:gap-[7.07px] max-[575px]:gap-[4.21px]">
                      <p
                        className="text-p1-medium m-0 text-[var(--color-paragraph)] line-through max-[991px]:text-[16px]!"
                        data-editable="pricing-page-m-starter-old-price"
                      >
                        $5.00
                      </p>
                    </div>
                    <div className="mb-[10px] flex items-center justify-center gap-[10px] p-0 max-[991px]:mb-[6px] max-[991px]:gap-[7.07px] max-[575px]:gap-[4.21px]">
                      <p
                        className="text-p2-medium m-0 text-[var(--color-paragraph)] max-[991px]:text-[14px]!"
                        data-editable="pricing-page-m-starter-period"
                      >
                        /month
                      </p>
                    </div>
                  </div>
                  <div className="my-[32px] flex w-full flex-col items-start gap-y-[2px]">
                    <PlanFeatureRow included>
                      <p
                        className="text-p2-regular m-0 flex-1 text-[var(--color-text)] max-[991px]:flex-wrap max-[575px]:text-[13px]!"
                        data-editable="pricing-page-m-starter-f1"
                      >
                        Daily check-ins
                      </p>
                    </PlanFeatureRow>
                    <PlanFeatureRow included>
                      <p
                        className="text-p2-regular m-0 flex-1 text-[var(--color-text)] max-[991px]:flex-wrap max-[575px]:text-[13px]!"
                        data-editable="pricing-page-m-starter-f2"
                      >
                        Habit tracker
                      </p>
                    </PlanFeatureRow>
                    <PlanFeatureRow included>
                      <p
                        className="text-p2-regular m-0 flex-1 text-[var(--color-text)] max-[991px]:flex-wrap max-[575px]:text-[13px]!"
                        data-editable="pricing-page-m-starter-f3"
                      >
                        Gentle reminders
                      </p>
                    </PlanFeatureRow>
                    <PlanFeatureRow included>
                      <p
                        className="text-p2-regular m-0 flex-1 text-[var(--color-text)] max-[991px]:flex-wrap max-[575px]:text-[13px]!"
                        data-editable="pricing-page-m-starter-f4"
                      >
                        Progress calendar
                      </p>
                    </PlanFeatureRow>
                    <PlanFeatureRow included>
                      <p
                        className="text-p2-regular m-0 flex-1 text-[var(--color-text)] max-[991px]:flex-wrap max-[575px]:text-[13px]!"
                        data-editable="pricing-page-m-starter-f5"
                      >
                        Light mode + dark mode
                      </p>
                    </PlanFeatureRow>
                    <PlanFeatureRow included={false}>
                      <p
                        className="text-p2-regular m-0 flex-1 text-[var(--color-text)] max-[991px]:flex-wrap max-[575px]:text-[13px]!"
                        data-editable="pricing-page-m-starter-f6"
                      >
                        No backup and sync
                      </p>
                    </PlanFeatureRow>
                    <PlanFeatureRow included={false}>
                      <p
                        className="text-p2-regular m-0 flex-1 text-[var(--color-text)] max-[991px]:flex-wrap max-[575px]:text-[13px]!"
                        data-editable="pricing-page-m-starter-f7"
                      >
                        No web access
                      </p>
                    </PlanFeatureRow>
                    <PlanFeatureRow included={false}>
                      <p
                        className="text-p2-regular m-0 flex-1 text-[var(--color-text)] max-[991px]:flex-wrap max-[575px]:text-[13px]!"
                        data-editable="pricing-page-m-starter-f8"
                      >
                        No AI tool
                      </p>
                    </PlanFeatureRow>
                  </div>
                  <div className="mt-auto flex flex-col gap-y-[8px]">
                    <a
                      href="#download"
                      onClick={(e) => e.preventDefault()}
                      style={{ fontFamily: 'var(--font-button)' }}
                      className="group relative flex cursor-pointer items-center justify-center gap-[16px] overflow-hidden rounded-[52px] bg-[var(--color-text)] px-[24px] py-[14px] text-[18px] leading-[1.4em] font-semibold text-[var(--color-background)] no-underline backdrop-blur-[12px]"
                    >
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 -z-1 bg-[linear-gradient(96deg,var(--color-accent-blue)_7.9%,var(--color-accent-peach)_50.19%,var(--color-accent-pink)_92.7%)] transition-opacity duration-500 ease-in-out group-hover:opacity-0"
                      />
                      <span className="m-0 leading-[1.4em]" data-editable="pricing-page-m-starter-cta">
                        Get Starter
                      </span>
                    </a>
                    <p
                      className="text-p2-medium m-0 text-center text-[var(--color-text)] max-[991px]:text-[14px]!"
                      data-editable="pricing-page-m-starter-trial"
                    >
                      Start 14 days free trial!
                    </p>
                  </div>
                </div>

                {/* Monthly Glow Plus Plan */}
                <div className="flex flex-col justify-start rounded-[24px] bg-[var(--color-surface-glass)] p-[32px] max-[991px]:p-[24px]">
                  <div className="mb-[2px] flex items-start justify-between">
                    <h3
                      className="text-card-title m-0 font-semibold! tracking-[-1px]! text-[var(--color-heading-accent)] max-[991px]:tracking-[0px]!"
                      data-editable="pricing-page-m-plus-title"
                    >
                      Glow Plus
                    </h3>
                  </div>
                  <p
                    className="text-p2-regular m-0 text-[var(--color-paragraph)] max-[575px]:text-[14px]!"
                    data-editable="pricing-page-m-plus-subtitle"
                  >
                    Perfect for getting started
                  </p>
                  <div className="mt-[18px] flex w-full items-end gap-[6px] max-[991px]:max-w-full max-[991px]:flex-wrap max-[991px]:gap-[4.24px] max-[575px]:gap-[2.53px]">
                    <p
                      className="text-numbers m-0 leading-[1em]! text-[var(--color-text)]"
                      data-editable="pricing-page-m-plus-price"
                    >
                      $9.80
                    </p>
                    <div className="mb-[10px] flex items-center justify-center gap-[10px] p-0 max-[991px]:mb-[6px] max-[991px]:gap-[7.07px] max-[575px]:gap-[4.21px]">
                      <p
                        className="text-p2-medium m-0 text-[var(--color-paragraph)] max-[991px]:text-[14px]!"
                        data-editable="pricing-page-m-plus-period"
                      >
                        /month
                      </p>
                    </div>
                  </div>
                  <div className="my-[32px] flex w-full flex-col items-start gap-y-[2px]">
                    <PlanFeatureRow included>
                      <p
                        className="text-p2-regular m-0 flex-1 text-[var(--color-text)] max-[991px]:flex-wrap max-[575px]:text-[13px]!"
                        data-editable="pricing-page-m-plus-f1"
                      >
                        Daily check-ins
                      </p>
                    </PlanFeatureRow>
                    <PlanFeatureRow included>
                      <p
                        className="text-p2-regular m-0 flex-1 text-[var(--color-text)] max-[991px]:flex-wrap max-[575px]:text-[13px]!"
                        data-editable="pricing-page-m-plus-f2"
                      >
                        Habit tracker
                      </p>
                    </PlanFeatureRow>
                    <PlanFeatureRow included>
                      <p
                        className="text-p2-regular m-0 flex-1 text-[var(--color-text)] max-[991px]:flex-wrap max-[575px]:text-[13px]!"
                        data-editable="pricing-page-m-plus-f3"
                      >
                        Gentle reminders
                      </p>
                    </PlanFeatureRow>
                    <PlanFeatureRow included>
                      <p
                        className="text-p2-regular m-0 flex-1 text-[var(--color-text)] max-[991px]:flex-wrap max-[575px]:text-[13px]!"
                        data-editable="pricing-page-m-plus-f4"
                      >
                        Progress calendar
                      </p>
                    </PlanFeatureRow>
                    <PlanFeatureRow included>
                      <p
                        className="text-p2-regular m-0 flex-1 text-[var(--color-text)] max-[991px]:flex-wrap max-[575px]:text-[13px]!"
                        data-editable="pricing-page-m-plus-f5"
                      >
                        Light mode + dark mode
                      </p>
                    </PlanFeatureRow>
                    <PlanFeatureRow included>
                      <p
                        className="text-p2-regular m-0 flex-1 text-[var(--color-text)] max-[991px]:flex-wrap max-[575px]:text-[13px]!"
                        data-editable="pricing-page-m-plus-f6"
                      >
                        Backup &amp; Sync available
                      </p>
                    </PlanFeatureRow>
                    <PlanFeatureRow included>
                      <p
                        className="text-p2-regular m-0 flex-1 text-[var(--color-text)] max-[991px]:flex-wrap max-[575px]:text-[13px]!"
                        data-editable="pricing-page-m-plus-f7"
                      >
                        Web access
                      </p>
                    </PlanFeatureRow>
                    <PlanFeatureRow included>
                      <p
                        className="text-p2-regular m-0 flex-1 text-[var(--color-text)] max-[991px]:flex-wrap max-[575px]:text-[13px]!"
                        data-editable="pricing-page-m-plus-f8"
                      >
                        Ai tools
                      </p>
                    </PlanFeatureRow>
                  </div>
                  <div className="mt-auto flex flex-col gap-y-[8px]">
                    <a
                      href="#download"
                      onClick={(e) => e.preventDefault()}
                      style={{ fontFamily: 'var(--font-button)' }}
                      className="flex min-h-[48px] cursor-pointer items-center justify-center gap-[16px] rounded-[52px] border border-[var(--color-border-subtle)] bg-[var(--color-surface-glass)] px-[24px] py-[14px] text-[18px] leading-[1.4em] font-semibold text-[var(--color-text)] no-underline backdrop-blur-[12px] transition-colors duration-300 ease-in-out hover:bg-[var(--color-text)] hover:text-[var(--color-background)]"
                    >
                      <span className="m-0 leading-[1.4em]" data-editable="pricing-page-m-plus-cta">
                        Get Glow Plus
                      </span>
                    </a>
                    <p
                      className="text-p2-medium m-0 text-center text-[var(--color-text)] max-[991px]:text-[14px]!"
                      data-editable="pricing-page-m-plus-trial"
                    >
                      Start 14 days free trial!
                    </p>
                  </div>
                </div>
              </div>
            ) : (
              <div
                role="tabpanel"
                aria-label="Yearly plans"
                className="grid grid-cols-3 gap-x-[18px] gap-y-[16px] max-[991px]:gap-x-[8px] max-[575px]:grid-cols-1 max-[575px]:gap-y-[8px]"
              >
                {/* Yearly Free Plan */}
                <div className="flex flex-col justify-start rounded-[24px] bg-[var(--color-surface-glass)] p-[32px] max-[991px]:p-[24px]">
                  <div className="mb-[2px] flex items-start justify-between">
                    <h3
                      className="text-card-title m-0 font-semibold! tracking-[-1px]! text-[var(--color-heading-accent)] max-[991px]:tracking-[0px]!"
                      data-editable="pricing-page-y-free-title"
                    >
                      Free
                    </h3>
                  </div>
                  <p
                    className="text-p2-regular m-0 text-[var(--color-paragraph)] max-[575px]:text-[14px]!"
                    data-editable="pricing-page-y-free-subtitle"
                  >
                    Perfect for getting started
                  </p>
                  <div className="mt-[18px] flex w-full items-end gap-[6px] max-[991px]:max-w-full max-[991px]:flex-wrap max-[991px]:gap-[4.24px] max-[575px]:gap-[2.53px]">
                    <p
                      className="text-numbers m-0 leading-[1em]! text-[var(--color-text)]"
                      data-editable="pricing-page-y-free-price"
                    >
                      $0.00
                    </p>
                    <div className="mb-[10px] flex items-center justify-center gap-[10px] p-0 max-[991px]:mb-[6px] max-[991px]:gap-[7.07px] max-[575px]:gap-[4.21px]">
                      <p
                        className="text-p2-medium m-0 text-[var(--color-paragraph)] max-[991px]:text-[14px]!"
                        data-editable="pricing-page-y-free-period"
                      >
                        /month
                      </p>
                    </div>
                  </div>
                  <div className="my-[32px] flex w-full flex-col items-start gap-y-[2px]">
                    <PlanFeatureRow included>
                      <p
                        className="text-p2-regular m-0 flex-1 text-[var(--color-text)] max-[991px]:flex-wrap max-[575px]:text-[13px]!"
                        data-editable="pricing-page-y-free-f1"
                      >
                        Daily check-ins
                      </p>
                    </PlanFeatureRow>
                    <PlanFeatureRow included>
                      <p
                        className="text-p2-regular m-0 flex-1 text-[var(--color-text)] max-[991px]:flex-wrap max-[575px]:text-[13px]!"
                        data-editable="pricing-page-y-free-f2"
                      >
                        Habit tracker
                      </p>
                    </PlanFeatureRow>
                    <PlanFeatureRow included>
                      <p
                        className="text-p2-regular m-0 flex-1 text-[var(--color-text)] max-[991px]:flex-wrap max-[575px]:text-[13px]!"
                        data-editable="pricing-page-y-free-f3"
                      >
                        Gentle reminders
                      </p>
                    </PlanFeatureRow>
                    <PlanFeatureRow included>
                      <p
                        className="text-p2-regular m-0 flex-1 text-[var(--color-text)] max-[991px]:flex-wrap max-[575px]:text-[13px]!"
                        data-editable="pricing-page-y-free-f4"
                      >
                        Progress calendar
                      </p>
                    </PlanFeatureRow>
                    <PlanFeatureRow included>
                      <p
                        className="text-p2-regular m-0 flex-1 text-[var(--color-text)] max-[991px]:flex-wrap max-[575px]:text-[13px]!"
                        data-editable="pricing-page-y-free-f5"
                      >
                        Light mode + dark mode
                      </p>
                    </PlanFeatureRow>
                    <PlanFeatureRow included={false}>
                      <p
                        className="text-p2-regular m-0 flex-1 text-[var(--color-text)] max-[991px]:flex-wrap max-[575px]:text-[13px]!"
                        data-editable="pricing-page-y-free-f6"
                      >
                        No backup and sync
                      </p>
                    </PlanFeatureRow>
                    <PlanFeatureRow included={false}>
                      <p
                        className="text-p2-regular m-0 flex-1 text-[var(--color-text)] max-[991px]:flex-wrap max-[575px]:text-[13px]!"
                        data-editable="pricing-page-y-free-f7"
                      >
                        No web access
                      </p>
                    </PlanFeatureRow>
                    <PlanFeatureRow included={false}>
                      <p
                        className="text-p2-regular m-0 flex-1 text-[var(--color-text)] max-[991px]:flex-wrap max-[575px]:text-[13px]!"
                        data-editable="pricing-page-y-free-f8"
                      >
                        No AI tool
                      </p>
                    </PlanFeatureRow>
                  </div>
                  <div className="mt-auto flex flex-col gap-y-[8px]">
                    <a
                      href="#download"
                      onClick={(e) => e.preventDefault()}
                      style={{ fontFamily: 'var(--font-button)' }}
                      className="flex min-h-[48px] cursor-pointer items-center justify-center gap-[16px] rounded-[52px] border border-[var(--color-border-subtle)] bg-[var(--color-surface-glass)] px-[24px] py-[14px] text-[18px] leading-[1.4em] font-semibold text-[var(--color-text)] no-underline backdrop-blur-[12px] transition-colors duration-300 ease-in-out hover:bg-[var(--color-text)] hover:text-[var(--color-background)]"
                    >
                      <span className="m-0 leading-[1.4em]" data-editable="pricing-page-y-free-cta">
                        Get Free
                      </span>
                    </a>
                  </div>
                </div>

                {/* Yearly Starter Plan */}
                <div className="flex flex-col justify-start rounded-[24px] bg-[var(--color-surface-glass)] p-[32px] max-[991px]:p-[24px]">
                  <div className="mb-[2px] flex items-start justify-between">
                    <h3
                      className="text-card-title m-0 font-semibold! tracking-[-1px]! text-[var(--color-heading-accent)] max-[991px]:tracking-[0px]!"
                      data-editable="pricing-page-y-starter-title"
                    >
                      Starter
                    </h3>
                    <div className="flex items-center justify-center gap-[10px] rounded-[6px] bg-[var(--color-surface-glass)] px-[6px] py-0">
                      <p
                        className="text-p2-semibold text-gradient m-0 max-[991px]:leading-[20px]!"
                        data-editable="pricing-page-y-starter-badge"
                      >
                        20% off
                      </p>
                    </div>
                  </div>
                  <p
                    className="text-p2-regular m-0 text-[var(--color-paragraph)] max-[575px]:text-[14px]!"
                    data-editable="pricing-page-y-starter-subtitle"
                  >
                    Perfect for getting started
                  </p>
                  <div className="mt-[18px] flex w-full items-end gap-[6px] max-[991px]:max-w-full max-[991px]:flex-wrap max-[991px]:gap-[4.24px] max-[575px]:gap-[2.53px]">
                    <p
                      className="text-numbers m-0 leading-[1em]! text-[var(--color-text)]"
                      data-editable="pricing-page-y-starter-price"
                    >
                      $28.99
                    </p>
                    <div className="mb-[10px] flex items-center justify-center gap-[10px] p-0 max-[991px]:mb-[6px] max-[991px]:gap-[7.07px] max-[575px]:gap-[4.21px]">
                      <p
                        className="text-p1-medium m-0 text-[var(--color-paragraph)] line-through max-[991px]:text-[16px]!"
                        data-editable="pricing-page-y-starter-old-price"
                      >
                        $55.00
                      </p>
                    </div>
                    <div className="mb-[10px] flex items-center justify-center gap-[10px] p-0 max-[991px]:mb-[6px] max-[991px]:gap-[7.07px] max-[575px]:gap-[4.21px]">
                      <p
                        className="text-p2-medium m-0 text-[var(--color-paragraph)] max-[991px]:text-[14px]!"
                        data-editable="pricing-page-y-starter-period"
                      >
                        /yearly
                      </p>
                    </div>
                  </div>
                  <div className="my-[32px] flex w-full flex-col items-start gap-y-[2px]">
                    <PlanFeatureRow included>
                      <p
                        className="text-p2-regular m-0 flex-1 text-[var(--color-text)] max-[991px]:flex-wrap max-[575px]:text-[13px]!"
                        data-editable="pricing-page-y-starter-f1"
                      >
                        Daily check-ins
                      </p>
                    </PlanFeatureRow>
                    <PlanFeatureRow included>
                      <p
                        className="text-p2-regular m-0 flex-1 text-[var(--color-text)] max-[991px]:flex-wrap max-[575px]:text-[13px]!"
                        data-editable="pricing-page-y-starter-f2"
                      >
                        Habit tracker
                      </p>
                    </PlanFeatureRow>
                    <PlanFeatureRow included>
                      <p
                        className="text-p2-regular m-0 flex-1 text-[var(--color-text)] max-[991px]:flex-wrap max-[575px]:text-[13px]!"
                        data-editable="pricing-page-y-starter-f3"
                      >
                        Gentle reminders
                      </p>
                    </PlanFeatureRow>
                    <PlanFeatureRow included>
                      <p
                        className="text-p2-regular m-0 flex-1 text-[var(--color-text)] max-[991px]:flex-wrap max-[575px]:text-[13px]!"
                        data-editable="pricing-page-y-starter-f4"
                      >
                        Progress calendar
                      </p>
                    </PlanFeatureRow>
                    <PlanFeatureRow included>
                      <p
                        className="text-p2-regular m-0 flex-1 text-[var(--color-text)] max-[991px]:flex-wrap max-[575px]:text-[13px]!"
                        data-editable="pricing-page-y-starter-f5"
                      >
                        Light mode + dark mode
                      </p>
                    </PlanFeatureRow>
                    <PlanFeatureRow included={false}>
                      <p
                        className="text-p2-regular m-0 flex-1 text-[var(--color-text)] max-[991px]:flex-wrap max-[575px]:text-[13px]!"
                        data-editable="pricing-page-y-starter-f6"
                      >
                        No backup and sync
                      </p>
                    </PlanFeatureRow>
                    <PlanFeatureRow included={false}>
                      <p
                        className="text-p2-regular m-0 flex-1 text-[var(--color-text)] max-[991px]:flex-wrap max-[575px]:text-[13px]!"
                        data-editable="pricing-page-y-starter-f7"
                      >
                        No web access
                      </p>
                    </PlanFeatureRow>
                    <PlanFeatureRow included={false}>
                      <p
                        className="text-p2-regular m-0 flex-1 text-[var(--color-text)] max-[991px]:flex-wrap max-[575px]:text-[13px]!"
                        data-editable="pricing-page-y-starter-f8"
                      >
                        No AI tool
                      </p>
                    </PlanFeatureRow>
                  </div>
                  <div className="mt-auto flex flex-col gap-y-[8px]">
                    <a
                      href="#download"
                      onClick={(e) => e.preventDefault()}
                      style={{ fontFamily: 'var(--font-button)' }}
                      className="group relative flex cursor-pointer items-center justify-center gap-[16px] overflow-hidden rounded-[52px] bg-[var(--color-text)] px-[24px] py-[14px] text-[18px] leading-[1.4em] font-semibold text-[var(--color-background)] no-underline backdrop-blur-[12px]"
                    >
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 -z-1 bg-[linear-gradient(96deg,var(--color-accent-blue)_7.9%,var(--color-accent-peach)_50.19%,var(--color-accent-pink)_92.7%)] transition-opacity duration-500 ease-in-out group-hover:opacity-0"
                      />
                      <span className="m-0 leading-[1.4em]" data-editable="pricing-page-y-starter-cta">
                        Get Starter
                      </span>
                    </a>
                    <p
                      className="text-p2-medium m-0 text-center text-[var(--color-text)] max-[991px]:text-[14px]!"
                      data-editable="pricing-page-y-starter-trial"
                    >
                      Start 14 days free trial!
                    </p>
                  </div>
                </div>

                {/* Yearly Glow Plus Plan */}
                <div className="flex flex-col justify-start rounded-[24px] bg-[var(--color-surface-glass)] p-[32px] max-[991px]:p-[24px]">
                  <div className="mb-[2px] flex items-start justify-between">
                    <h3
                      className="text-card-title m-0 font-semibold! tracking-[-1px]! text-[var(--color-heading-accent)] max-[991px]:tracking-[0px]!"
                      data-editable="pricing-page-y-plus-title"
                    >
                      Glow Plus
                    </h3>
                  </div>
                  <p
                    className="text-p2-regular m-0 text-[var(--color-paragraph)] max-[575px]:text-[14px]!"
                    data-editable="pricing-page-y-plus-subtitle"
                  >
                    Perfect for getting started
                  </p>
                  <div className="mt-[18px] flex w-full items-end gap-[6px] max-[991px]:max-w-full max-[991px]:flex-wrap max-[991px]:gap-[4.24px] max-[575px]:gap-[2.53px]">
                    <p
                      className="text-numbers m-0 leading-[1em]! text-[var(--color-text)]"
                      data-editable="pricing-page-y-plus-price"
                    >
                      $90.80
                    </p>
                    <div className="mb-[10px] flex items-center justify-center gap-[10px] p-0 max-[991px]:mb-[6px] max-[991px]:gap-[7.07px] max-[575px]:gap-[4.21px]">
                      <p
                        className="text-p2-medium m-0 text-[var(--color-paragraph)] max-[991px]:text-[14px]!"
                        data-editable="pricing-page-y-plus-period"
                      >
                        /yearly
                      </p>
                    </div>
                  </div>
                  <div className="my-[32px] flex w-full flex-col items-start gap-y-[2px]">
                    <PlanFeatureRow included>
                      <p
                        className="text-p2-regular m-0 flex-1 text-[var(--color-text)] max-[991px]:flex-wrap max-[575px]:text-[13px]!"
                        data-editable="pricing-page-y-plus-f1"
                      >
                        Daily check-ins
                      </p>
                    </PlanFeatureRow>
                    <PlanFeatureRow included>
                      <p
                        className="text-p2-regular m-0 flex-1 text-[var(--color-text)] max-[991px]:flex-wrap max-[575px]:text-[13px]!"
                        data-editable="pricing-page-y-plus-f2"
                      >
                        Habit tracker
                      </p>
                    </PlanFeatureRow>
                    <PlanFeatureRow included>
                      <p
                        className="text-p2-regular m-0 flex-1 text-[var(--color-text)] max-[991px]:flex-wrap max-[575px]:text-[13px]!"
                        data-editable="pricing-page-y-plus-f3"
                      >
                        Gentle reminders
                      </p>
                    </PlanFeatureRow>
                    <PlanFeatureRow included>
                      <p
                        className="text-p2-regular m-0 flex-1 text-[var(--color-text)] max-[991px]:flex-wrap max-[575px]:text-[13px]!"
                        data-editable="pricing-page-y-plus-f4"
                      >
                        Progress calendar
                      </p>
                    </PlanFeatureRow>
                    <PlanFeatureRow included>
                      <p
                        className="text-p2-regular m-0 flex-1 text-[var(--color-text)] max-[991px]:flex-wrap max-[575px]:text-[13px]!"
                        data-editable="pricing-page-y-plus-f5"
                      >
                        Light mode + dark mode
                      </p>
                    </PlanFeatureRow>
                    <PlanFeatureRow included>
                      <p
                        className="text-p2-regular m-0 flex-1 text-[var(--color-text)] max-[991px]:flex-wrap max-[575px]:text-[13px]!"
                        data-editable="pricing-page-y-plus-f6"
                      >
                        Backup &amp; Sync available
                      </p>
                    </PlanFeatureRow>
                    <PlanFeatureRow included>
                      <p
                        className="text-p2-regular m-0 flex-1 text-[var(--color-text)] max-[991px]:flex-wrap max-[575px]:text-[13px]!"
                        data-editable="pricing-page-y-plus-f7"
                      >
                        Web access
                      </p>
                    </PlanFeatureRow>
                    <PlanFeatureRow included>
                      <p
                        className="text-p2-regular m-0 flex-1 text-[var(--color-text)] max-[991px]:flex-wrap max-[575px]:text-[13px]!"
                        data-editable="pricing-page-y-plus-f8"
                      >
                        Ai tools
                      </p>
                    </PlanFeatureRow>
                  </div>
                  <div className="mt-auto flex flex-col gap-y-[8px]">
                    <a
                      href="#download"
                      onClick={(e) => e.preventDefault()}
                      style={{ fontFamily: 'var(--font-button)' }}
                      className="flex min-h-[48px] cursor-pointer items-center justify-center gap-[16px] rounded-[52px] border border-[var(--color-border-subtle)] bg-[var(--color-surface-glass)] px-[24px] py-[14px] text-[18px] leading-[1.4em] font-semibold text-[var(--color-text)] no-underline backdrop-blur-[12px] transition-colors duration-300 ease-in-out hover:bg-[var(--color-text)] hover:text-[var(--color-background)]"
                    >
                      <span className="m-0 leading-[1.4em]" data-editable="pricing-page-y-plus-cta">
                        Get Glow Plus
                      </span>
                    </a>
                    <p
                      className="text-p2-medium m-0 text-center text-[var(--color-text)] max-[991px]:text-[14px]!"
                      data-editable="pricing-page-y-plus-trial"
                    >
                      Start 14 days free trial!
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </Container>
    </section>
  )
}
