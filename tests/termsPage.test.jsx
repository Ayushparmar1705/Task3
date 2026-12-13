import { fireEvent, render, screen } from '@testing-library/react'
import { describe, expect, test } from 'vitest'
import App from '../src/App.jsx'

describe('TermsPage', () => {
  test('renders terms hero, last updated date, and all policy clauses', () => {
    window.history.pushState({}, '', '/terms-service/')
    const { container } = render(<App />)

    expect(
      screen.getByRole('heading', { level: 1, name: /terms of service/i }),
    ).toBeInTheDocument()
    expect(screen.getByText(/last update:/i)).toBeInTheDocument()
    expect(screen.getByText(/12 march, 2026/i)).toBeInTheDocument()
    expect(
      screen.getByRole('heading', { level: 3, name: /1\. acceptance of terms/i }),
    ).toBeInTheDocument()
    expect(
      screen.getByRole('heading', { level: 3, name: /12\. contact us/i }),
    ).toBeInTheDocument()
    expect(screen.getByText(/support@glowinglyapp\.com/i)).toBeInTheDocument()

    for (const sectionId of ['terms-hero', 'terms-content']) {
      expect(container.querySelector(`[data-section-id="${sectionId}"]`)).toBeInTheDocument()
    }
  })

  test('enforces unique literal data-editable markers scoped to terms or shared sections', () => {
    window.history.pushState({}, '', '/terms-service/')
    const { container } = render(<App />)

    const ids = Array.from(container.querySelectorAll('[data-editable]')).map((el) =>
      el.getAttribute('data-editable'),
    )
    expect(ids.length).toBeGreaterThan(24)
    expect(new Set(ids).size).toBe(ids.length)

    for (const el of container.querySelectorAll('[data-editable]')) {
      const section = el.closest('[data-section-id]')
      expect(section).not.toBeNull()
      const sectionId = section.getAttribute('data-section-id')
      if (sectionId !== 'shared-header' && sectionId !== 'shared-footer') {
        expect(el.closest('[data-page-id="terms"]')).not.toBeNull()
      }
    }
  })

  test('navigates from Support and Footer Terms of Service links', () => {
    window.history.pushState({}, '', '/support/')
    render(<App />)

    const termsLinks = screen.getAllByRole('link', { name: /terms of service/i })
    fireEvent.click(termsLinks[0])

    expect(window.location.pathname).toBe('/terms-service/')
    expect(
      screen.getByRole('heading', { level: 1, name: /terms of service/i }),
    ).toBeInTheDocument()
  })
})
