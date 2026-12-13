import { fireEvent, render, screen, within } from '@testing-library/react'
import { describe, expect, test } from 'vitest'
import App from '../src/App.jsx'

describe('HomePage', () => {
  test('renders hero headline and all primary home sections', () => {
    window.history.pushState({}, '', '/')
    const { container } = render(<App />)

    expect(
      screen.getByRole('heading', { level: 1, name: /make every day shine!/i }),
    ).toBeInTheDocument()

    for (const sectionId of [
      'shared-header',
      'home-hero',
      'home-how-it-works',
      'home-key-features',
      'home-stats',
      'home-testimonials',
      'home-more-features',
      'shared-footer',
    ]) {
      expect(container.querySelector(`[data-section-id="${sectionId}"]`)).toBeInTheDocument()
    }
  })

  test('has unique literal data-editable identifiers scoped to home or shared sections', () => {
    window.history.pushState({}, '', '/')
    const { container } = render(<App />)

    const editableNodes = container.querySelectorAll('[data-editable]')
    const ids = Array.from(editableNodes).map((el) => el.getAttribute('data-editable'))
    expect(ids.length).toBeGreaterThan(80)
    expect(new Set(ids).size).toBe(ids.length)

    for (const el of editableNodes) {
      const section = el.closest('[data-section-id]')
      expect(section).not.toBeNull()
      const sectionId = section.getAttribute('data-section-id')
      if (sectionId !== 'shared-header' && sectionId !== 'shared-footer') {
        expect(el.closest('[data-page-id="home"]')).not.toBeNull()
      }
    }
  })

  test('toggles mobile navigation drawer and restores closed state on Escape', () => {
    window.history.pushState({}, '', '/')
    render(<App />)

    const toggle = screen.getByRole('button', { name: /open navigation menu/i })
    expect(toggle).toHaveAttribute('aria-expanded', 'false')

    fireEvent.click(toggle)
    expect(toggle).toHaveAttribute('aria-expanded', 'true')
    expect(screen.getByRole('button', { name: /close navigation menu/i })).toBeInTheDocument()

    fireEvent.keyDown(document, { key: 'Escape' })
    expect(toggle).toHaveAttribute('aria-expanded', 'false')
  })

  test('navigates between routes via primary header links', () => {
    window.history.pushState({}, '', '/')
    render(<App />)

    const nav = screen.getByRole('navigation', { name: /main navigation/i })
    fireEvent.click(within(nav).getByRole('link', { name: 'Features' }))
    expect(window.location.pathname).toBe('/features/')
    expect(
      screen.getByRole('heading', {
        level: 1,
        name: /a self-care app that feels like a breath of fresh air/i,
      }),
    ).toBeInTheDocument()
  })
})
