import { fireEvent, render, screen, within } from '@testing-library/react'
import { describe, expect, test } from 'vitest'
import App from '../src/App.jsx'

describe('SupportPage', () => {
  test('renders support hero, contact form, community panel, direct channels, and FAQ section', () => {
    window.history.pushState({}, '', '/support/')
    const { container } = render(<App />)

    expect(
      screen.getByRole('heading', { level: 1, name: /we’re here to help you!/i }),
    ).toBeInTheDocument()
    expect(screen.getByRole('heading', { level: 2, name: /contact our team/i })).toBeInTheDocument()
    expect(screen.getByPlaceholderText('Name')).toBeInTheDocument()
    expect(screen.getByPlaceholderText('Email')).toBeInTheDocument()
    expect(screen.getByPlaceholderText('Subject')).toBeInTheDocument()
    expect(screen.getByRole('combobox', { name: /topic/i })).toBeInTheDocument()
    expect(screen.getByPlaceholderText('Start writing here')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /send message/i })).toBeInTheDocument()
    expect(screen.getByText(/join our community/i)).toBeInTheDocument()
    expect(
      screen.getByRole('heading', { level: 3, name: /reach out directly/i }),
    ).toBeInTheDocument()
    expect(
      screen.getByRole('heading', { level: 2, name: /frequently asked questions/i }),
    ).toBeInTheDocument()

    for (const sectionId of ['support-hero', 'support-faq']) {
      expect(container.querySelector(`[data-section-id="${sectionId}"]`)).toBeInTheDocument()
    }
  })

  test('submits support form with email validation and enforces unique data-editable markers', () => {
    window.history.pushState({}, '', '/support/')
    const { container } = render(<App />)

    const ids = Array.from(container.querySelectorAll('[data-editable]')).map((el) =>
      el.getAttribute('data-editable'),
    )
    expect(ids.length).toBeGreaterThan(25)
    expect(new Set(ids).size).toBe(ids.length)

    for (const el of container.querySelectorAll('[data-editable]')) {
      const section = el.closest('[data-section-id]')
      expect(section).not.toBeNull()
      const sectionId = section.getAttribute('data-section-id')
      if (sectionId !== 'shared-header' && sectionId !== 'shared-footer') {
        expect(el.closest('[data-page-id="support"]')).not.toBeNull()
      }
    }

    fireEvent.click(screen.getByRole('button', { name: /send message/i }))
    expect(screen.getByRole('alert')).toHaveTextContent(/please enter your email/i)

    fireEvent.change(screen.getByPlaceholderText('Email'), {
      target: { value: 'alex@glowingly.com' },
    })
    fireEvent.click(screen.getByRole('button', { name: /send message/i }))
    expect(screen.getByRole('status')).toHaveTextContent(
      /we received your message! we will respond within 48 hours\./i,
    )
  })

  test('highlights active Support nav link and toggles FAQ accordion items', () => {
    window.history.pushState({}, '', '/support/')
    const { container } = render(<App />)

    const nav = screen.getByRole('navigation', { name: /main navigation/i })
    expect(within(nav).getByRole('link', { name: 'Support' })).toHaveAttribute(
      'aria-current',
      'page',
    )

    const faqSection = container.querySelector('[data-section-id="support-faq"]')
    const buttons = within(faqSection).getAllByRole('button')
    expect(buttons[0]).toHaveAttribute('aria-expanded', 'true')
    fireEvent.click(buttons[0])
    expect(buttons[0]).toHaveAttribute('aria-expanded', 'false')

    expect(buttons[1]).toHaveAttribute('aria-expanded', 'false')
    fireEvent.click(buttons[1])
    expect(buttons[1]).toHaveAttribute('aria-expanded', 'true')
  })
})
