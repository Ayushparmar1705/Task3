import { fireEvent, render, screen, within } from '@testing-library/react'
import { describe, expect, test } from 'vitest'
import App from '../src/App.jsx'

describe('AboutPage', () => {
  test('renders about hero, mission story, values, partners, and FAQ sections', () => {
    window.history.pushState({}, '', '/about/')
    const { container } = render(<App />)

    expect(
      screen.getByRole('heading', {
        level: 1,
        name: /we built glowingly to make self-care feel natural/i,
      }),
    ).toBeInTheDocument()
    expect(screen.getByRole('heading', { level: 2, name: /what drives us/i })).toBeInTheDocument()
    expect(screen.getByText('Simplicity')).toBeInTheDocument()
    expect(screen.getByText('Compassion')).toBeInTheDocument()
    expect(screen.getByText('Innovation')).toBeInTheDocument()
    expect(screen.getByText('Privacy')).toBeInTheDocument()
    expect(
      screen.getByRole('heading', { level: 2, name: /frequently asked questions/i }),
    ).toBeInTheDocument()

    for (const sectionId of [
      'about-hero',
      'about-mission-story',
      'about-values',
      'about-partners',
      'about-faq',
    ]) {
      expect(container.querySelector(`[data-section-id="${sectionId}"]`)).toBeInTheDocument()
    }
  })

  test('toggles FAQ accordion items interactively', () => {
    window.history.pushState({}, '', '/about/')
    const { container } = render(<App />)

    const faqSection = container.querySelector('[data-section-id="about-faq"]')
    const buttons = within(faqSection).getAllByRole('button')
    expect(buttons).toHaveLength(6)
    expect(buttons[0]).toHaveAttribute('aria-expanded', 'false')
    expect(buttons[2]).toHaveAttribute('aria-expanded', 'true')

    fireEvent.click(buttons[0])
    expect(buttons[0]).toHaveAttribute('aria-expanded', 'true')

    fireEvent.click(buttons[2])
    expect(buttons[2]).toHaveAttribute('aria-expanded', 'false')
  })

  test('highlights active About nav link and maintains unique data-editable markers', () => {
    window.history.pushState({}, '', '/about/')
    const { container } = render(<App />)

    const nav = screen.getByRole('navigation', { name: /main navigation/i })
    expect(within(nav).getByRole('link', { name: 'About' })).toHaveAttribute('aria-current', 'page')

    const editableNodes = container.querySelectorAll('[data-editable]')
    const ids = Array.from(editableNodes).map((el) => el.getAttribute('data-editable'))
    expect(ids.length).toBeGreaterThan(40)
    expect(new Set(ids).size).toBe(ids.length)

    for (const el of editableNodes) {
      const section = el.closest('[data-section-id]')
      expect(section).not.toBeNull()
      const sectionId = section.getAttribute('data-section-id')
      if (sectionId !== 'shared-header' && sectionId !== 'shared-footer') {
        expect(el.closest('[data-page-id="about"]')).not.toBeNull()
      }
    }
  })
})
