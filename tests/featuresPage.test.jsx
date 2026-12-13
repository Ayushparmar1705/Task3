import { render, screen, within } from '@testing-library/react'
import { describe, expect, test } from 'vitest'
import App from '../src/App.jsx'

describe('FeaturesPage', () => {
  test('renders features hero, showcase, bento highlights, and reasons sections', () => {
    window.history.pushState({}, '', '/features/')
    const { container } = render(<App />)

    expect(
      screen.getByRole('heading', {
        level: 1,
        name: /a self-care app that feels like a breath of fresh air/i,
      }),
    ).toBeInTheDocument()
    expect(screen.getByText('Simple Daily Tasks')).toBeInTheDocument()
    expect(screen.getByText('Night Mode')).toBeInTheDocument()
    expect(screen.getByText('Smart Task & Reminder')).toBeInTheDocument()
    expect(screen.getByText('Streak Calendar')).toBeInTheDocument()
    expect(screen.getByText('Available Offline')).toBeInTheDocument()
    expect(screen.getByText(/more reasons to love glowingly/i)).toBeInTheDocument()

    for (const sectionId of [
      'features-hero',
      'features-showcase',
      'features-highlights',
      'features-reasons',
    ]) {
      expect(container.querySelector(`[data-section-id="${sectionId}"]`)).toBeInTheDocument()
    }
  })

  test('highlights active Features nav link and maintains unique data-editable markers', () => {
    window.history.pushState({}, '', '/features/')
    const { container } = render(<App />)

    const nav = screen.getByRole('navigation', { name: /main navigation/i })
    expect(within(nav).getByRole('link', { name: 'Features' })).toHaveAttribute(
      'aria-current',
      'page',
    )

    const editableNodes = container.querySelectorAll('[data-editable]')
    const ids = Array.from(editableNodes).map((el) => el.getAttribute('data-editable'))
    expect(ids.length).toBeGreaterThan(45)
    expect(new Set(ids).size).toBe(ids.length)

    for (const el of editableNodes) {
      const section = el.closest('[data-section-id]')
      expect(section).not.toBeNull()
      const sectionId = section.getAttribute('data-section-id')
      if (sectionId !== 'shared-header' && sectionId !== 'shared-footer') {
        expect(el.closest('[data-page-id="features"]')).not.toBeNull()
      }
    }
  })

  test('renders bento highlight images with explicit webp sources', () => {
    window.history.pushState({}, '', '/features/')
    const { container } = render(<App />)

    for (const id of [
      'features-page-bento-night-img',
      'features-page-bento-smart-img',
      'features-page-bento-streak-img',
      'features-page-bento-offline-img',
    ]) {
      const img = container.querySelector(`img[data-editable="${id}"]`)
      expect(img).toBeInTheDocument()
      expect(img.getAttribute('src')).toMatch(/\.webp$/)
    }
  })
})
