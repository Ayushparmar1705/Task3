import { fireEvent, render, screen, within } from '@testing-library/react'
import { describe, expect, test } from 'vitest'
import App from '../src/App.jsx'

describe('FeedbackPage', () => {
  test.each(['/testimonials', '/testimonials/'])('renders feedback at %s', (path) => {
    window.history.pushState({}, '', path)
    const { container } = render(<App />)

    expect(screen.getByRole('heading', { level: 1, name: /what people are saying about lumora/i })).toBeInTheDocument()
    expect(document.title).toBe('Feedback – Lumora')
    expect(screen.getByLabelText('Average rating: 4.8 out of 5')).toBeInTheDocument()
    const reviews = screen.getByRole('region', { name: 'Customer feedback' })
    expect(within(reviews).getAllByRole('article')).toHaveLength(15)
    expect(within(reviews).getAllByLabelText('5.0 out of 5 stars')).toHaveLength(15)
    const editable = [...container.querySelectorAll('[data-editable]')]
    expect(new Set(editable.map((el) => el.dataset.editable)).size).toBe(editable.length)
    editable.forEach((el) => expect(el.closest('[data-section-id]')).not.toBeNull())
  })

  test('opens feedback from the shared footer and can navigate away', () => {
    window.history.pushState({}, '', '/features/')
    render(<App />)
    fireEvent.click(screen.getByRole('link', { name: 'Feedbacks' }))
    expect(window.location.pathname).toBe('/testimonials/')
    expect(screen.getByRole('heading', { level: 1, name: /what people are saying about lumora/i })).toBeInTheDocument()
    fireEvent.click(within(screen.getByRole('navigation')).getByRole('link', { name: 'About' }))
    expect(screen.getByRole('heading', { level: 1, name: /we built lumora/i })).toBeInTheDocument()
  })
})
