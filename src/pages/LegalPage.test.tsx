import { act, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import i18n from '@/i18n'
import { legalDocFor, legalPaths } from '@/config/routes'
import App from '@/App'

describe('legal pages', () => {
  beforeEach(async () => {
    localStorage.clear()
    await act(() => i18n.changeLanguage('es'))
  })
  afterEach(() => window.history.replaceState(null, '', '/'))

  it('maps only the legal paths to a document', () => {
    expect(legalDocFor('/terminos')).toBe('terms')
    expect(legalDocFor('/privacidad/')).toBe('privacy')
    expect(legalDocFor('/')).toBeNull()
    expect(legalDocFor('/otra')).toBeNull()
  })

  it('renders the terms with the provider data and sets the title', () => {
    window.history.replaceState(null, '', legalPaths.terms)
    render(<App />)
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(
      'Términos y condiciones de uso',
    )
    expect(screen.getAllByText(/1043298698-7/).length).toBeGreaterThan(0)
    expect(document.title).toContain('Términos y condiciones')
  })

  it('renders the privacy policy in English with the translation note', async () => {
    window.history.replaceState(null, '', legalPaths.privacy)
    render(<App />)
    await userEvent.click(screen.getAllByRole('button', { name: 'en' })[0])
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(
      'Personal data processing policy',
    )
    expect(screen.getByText(/Spanish version prevails/)).toBeInTheDocument()
  })

  it('links the footer to the legal pages', () => {
    render(<App />)
    expect(screen.getByRole('link', { name: 'Términos' })).toHaveAttribute('href', '/terminos')
    expect(screen.getByRole('link', { name: 'Privacidad' })).toHaveAttribute('href', '/privacidad')
  })
})
