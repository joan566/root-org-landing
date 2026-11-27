import { act, render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { beforeEach, describe, expect, it } from 'vitest'
import i18n from '@/i18n'
import { links } from '@/config/env'
import App from './App'

describe('App', () => {
  beforeEach(async () => {
    localStorage.clear()
    document.documentElement.dataset.theme = 'light'
    await act(() => i18n.changeLanguage('es'))
  })

  it('renders the Spanish copy and every anchored section', () => {
    render(<App />)
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Controla tu inventario')
    for (const id of ['features', 'modules', 'how', 'pricing', 'faq']) {
      expect(document.getElementById(id)).toBeInTheDocument()
    }
  })

  it('switches to English and syncs <html lang> and the title', async () => {
    render(<App />)
    await userEvent.click(screen.getAllByRole('button', { name: 'en' })[0])
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Control your inventory')
    expect(document.documentElement.lang).toBe('en')
    expect(document.title).toContain('Inventory and sales')
  })

  it('toggles the theme and remembers it', async () => {
    render(<App />)
    await userEvent.click(screen.getByRole('button', { name: /tema oscuro/i }))
    expect(document.documentElement.dataset.theme).toBe('dark')
    expect(localStorage.getItem('rootorg.theme')).toBe('dark')
  })

  it('points the CTAs at the Flutter web app auth routes', () => {
    render(<App />)
    const header = screen.getByRole('banner')
    expect(within(header).getByRole('link', { name: 'Iniciar sesión' })).toHaveAttribute(
      'href',
      links.signIn,
    )
    expect(within(header).getByRole('link', { name: 'Comenzar gratis' })).toHaveAttribute(
      'href',
      links.register,
    )
    expect(links.signIn).toMatch(/\/#\/auth\/sign-in$/)
    expect(links.register).toMatch(/\/#\/auth\/register$/)
  })

  it('switches module tabs', async () => {
    render(<App />)
    const tab = screen.getByRole('tab', { name: /Ventas y POS/ })
    await userEvent.click(tab)
    expect(tab).toHaveAttribute('aria-selected', 'true')
    expect(
      await screen.findByText(
        'Punto de venta rápido, pensado para mostrador',
        {},
        { timeout: 2000 },
      ),
    ).toBeInTheDocument()
  })
})
