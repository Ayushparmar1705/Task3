import { fireEvent, render, screen, within } from '@testing-library/react'
import { describe, expect, test } from 'vitest'
import App from '../src/App.jsx'

describe('PricingPage', () => {
  test('renders pricing hero, billing toggle, plan cards, and FAQ section', () => {
    window.history.pushState({}, '', '/pricing/')
    const { container } = render(<App />)

    expect(
      screen.getByRole('heading', { level: 1, name: /fair pricing for a calmer you/i }),
    ).toBeInTheDocument()
    expect(screen.getByRole('tab', { name: 'Monthly' })).toBeInTheDocument()
    expect(screen.getByRole('tab', { name: 'Yearly' })).toBeInTheDocument()
    expect(screen.getByText('$3.99')).toBeInTheDocument()
    expect(screen.getByText('$9.80')).toBeInTheDocument()
    expect(
      screen.getByRole('heading', { level: 2, name: /frequently asked questions/i }),
    ).toBeInTheDocument()

    for (const sectionId of ['pricing-hero', 'pricing-plans', 'pricing-faq']) {
      expect(container.querySelector(`[data-section-id="${sectionId}"]`)).toBeInTheDocument()
    }
  })

  test('switches between Monthly and Yearly billing with unique data-editable markers', () => {
    window.history.pushState({}, '', '/pricing/')
    const { container } = render(<App />)

    const monthlyIds = Array.from(container.querySelectorAll('[data-editable]')).map((el) =>
      el.getAttribute('data-editable'),
    )
    expect(monthlyIds.length).toBeGreaterThan(70)
    expect(new Set(monthlyIds).size).toBe(monthlyIds.length)

    fireEvent.click(screen.getByRole('tab', { name: 'Yearly' }))
    expect(screen.getByText('$28.99')).toBeInTheDocument()
    expect(screen.getByText('$90.80')).toBeInTheDocument()

    const yearlyIds = Array.from(container.querySelectorAll('[data-editable]')).map((el) =>
      el.getAttribute('data-editable'),
    )
    expect(yearlyIds.length).toBeGreaterThan(70)
    expect(new Set(yearlyIds).size).toBe(yearlyIds.length)

    for (const el of container.querySelectorAll('[data-editable]')) {
      const section = el.closest('[data-section-id]')
      expect(section).not.toBeNull()
      const sectionId = section.getAttribute('data-section-id')
      if (sectionId !== 'shared-header' && sectionId !== 'shared-footer') {
        expect(el.closest('[data-page-id="pricing"]')).not.toBeNull()
      }
    }
  })

  test('highlights active Pricing nav link and toggles FAQ accordion items', () => {
    window.history.pushState({}, '', '/pricing/')
    const { container } = render(<App />)

    const nav = screen.getByRole('navigation', { name: /main navigation/i })
    expect(within(nav).getByRole('link', { name: 'Pricing' })).toHaveAttribute(
      'aria-current',
      'page',
    )

    const faqSection = container.querySelector('[data-section-id="pricing-faq"]')
    const buttons = within(faqSection).getAllByRole('button')
    expect(buttons[0]).toHaveAttribute('aria-expanded', 'false')
    fireEvent.click(buttons[0])
    expect(buttons[0]).toHaveAttribute('aria-expanded', 'true')
  })
})
