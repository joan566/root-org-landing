import { act, fireEvent, render, screen, waitFor, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import i18n from '@/i18n'
import { links } from '@/config/env'
import App from './App'

describe('App', () => {
  beforeEach(async () => {
    localStorage.clear()
    window.location.hash = ''
    document.documentElement.dataset.theme = 'light'
    await act(() => i18n.changeLanguage('es'))
    // The reviews section calls the backend; an empty list keeps these tests offline.
    vi.stubGlobal(
      'fetch',
      vi.fn(
        async () =>
          new Response(JSON.stringify({ total: 0, average: null, distribution: {}, items: [] }), {
            status: 200,
          }),
      ),
    )
  })

  it('renders the Spanish copy and every anchored section', () => {
    render(<App />)
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(
      'Que no sea el cliente quien te avise que se acabó',
    )
    for (const id of ['features', 'how', 'pricing', 'faq']) {
      expect(document.getElementById(id)).toBeInTheDocument()
    }
  })

  it('hides the reviews section until there is one, unless its link is opened', async () => {
    render(<App />)
    await waitFor(() => expect(fetch).toHaveBeenCalled())
    const header = within(screen.getByRole('banner'))
    expect(document.getElementById('reviews')).not.toBeInTheDocument()
    expect(header.queryByRole('link', { name: 'Opiniones' })).not.toBeInTheDocument()

    await userEvent.click(screen.getByRole('link', { name: 'Dar mi opinión' }))
    act(() => {
      window.location.hash = '#reviews'
    })
    expect(await screen.findByText('Aún no hay opiniones')).toBeInTheDocument()
    expect(header.getByRole('link', { name: 'Opiniones' })).toBeInTheDocument()
  })

  it('shows the monthly and yearly price of each plan, and what all of them include', () => {
    render(<App />)
    const pricing = within(document.getElementById('pricing')!)
    // es-CO formats COP as "$ 49.000" with a non-breaking space.
    for (const price of ['49.000', '119.000', '249.000']) {
      expect(
        pricing.getByText((text) => text.replace(/\s/g, '') === `$${price}`),
      ).toBeInTheDocument()
    }
    for (const price of ['490.000', '1.190.000', '2.490.000']) {
      expect(
        pricing.getByText((text) => text.replace(/\s/g, '') === `o$${price}alaño`),
      ).toBeInTheDocument()
    }
    expect(pricing.getAllByText(/asistente por texto y por voz/)).toHaveLength(3)
    expect(pricing.getByText(/^600 facturas electrónicas al mes/)).toBeInTheDocument()
    expect(pricing.getByText(/^2\.000 facturas electrónicas al mes/)).toBeInTheDocument()
    expect(pricing.getByText(/Sin cobros adicionales de impuestos/)).toBeInTheDocument()
  })

  it('works out the monthly loss and is honest when the plan does not pay for itself', () => {
    render(<App />)
    const calc = within(document.getElementById('calculator')!)
    const amount = (n: string) => calc.getByText((text) => text.replace(/\s/g, '') === `$${n}`)
    // 2 a week × 52/12 × $15.000 = $130.000; $119.000 / $15.000 → 8 sales.
    expect(amount('130.000')).toBeInTheDocument()
    expect(calc.getByText(/Con recuperar 8 de esas ventas/)).toBeInTheDocument()

    fireEvent.change(calc.getByLabelText(/Lo que ganas/), { target: { value: '2000' } })
    expect(amount('17.000')).toBeInTheDocument()
    expect(calc.getByText(/no alcanza para cubrir el plan/)).toBeInTheDocument()
  })

  it('counts the visit and each button once, and nothing on the legal pages', async () => {
    const sent = () =>
      vi
        .mocked(fetch)
        .mock.calls.map(([url]) => new URL(String(url)))
        .filter((url) => url.pathname === '/api/v1/public/site-events')
        .map((url) => url.searchParams.get('event'))

    window.history.pushState({}, '', '/privacidad')
    render(<App />).unmount()
    window.history.pushState({}, '', '/')
    expect(sent()).toEqual([])

    render(<App />)
    expect(sent()).toEqual(['VISIT'])
    const [register, another] = screen.getAllByRole('link', { name: /gratis/ })
    await userEvent.click(register)
    await userEvent.click(another)
    await userEvent.click(screen.getByRole('link', { name: /WhatsApp/ }))
    expect(sent()).toEqual(['VISIT', 'REGISTER', 'WHATSAPP'])
  })

  it("stops counting the owner's browser with their link, and counts it again", async () => {
    const counted = () =>
      vi.mocked(fetch).mock.calls.filter(([url]) => String(url).includes('site-events')).length

    window.history.pushState({}, '', '/?de=qr&mis-visitas=no')
    const first = render(<App />)
    expect(screen.getByText(/ya no se cuentan/)).toBeInTheDocument()
    expect(window.location.search).toBe('?de=qr')
    first.unmount()

    const next = render(<App />)
    await userEvent.click(screen.getByRole('link', { name: /WhatsApp/ }))
    expect(screen.queryByText(/ya no se cuentan/)).not.toBeInTheDocument()
    expect(counted()).toBe(0)
    next.unmount()

    window.history.pushState({}, '', '/?mis-visitas=si')
    render(<App />)
    expect(screen.getByText(/navegador se cuentan/)).toBeInTheDocument()
    expect(counted()).toBe(1)
    window.history.pushState({}, '', '/')
  })

  it('switches to English and syncs <html lang> and the title', async () => {
    render(<App />)
    await userEvent.click(screen.getAllByRole('button', { name: 'en' })[0])
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent("Don't let a customer")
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
    expect(within(header).getByRole('link', { name: 'Probar gratis' })).toHaveAttribute(
      'href',
      links.register,
    )
    expect(links.signIn).toMatch(/\/#\/auth\/sign-in$/)
    expect(links.register).toMatch(/\/#\/auth\/register$/)
  })

  it('opens a WhatsApp chat with a message in the current language', () => {
    render(<App />)
    const href = screen.getByRole('link', { name: /WhatsApp/ }).getAttribute('href')!
    const url = new URL(href)
    expect(url.origin + url.pathname).toMatch(/^https:\/\/wa\.me\/\d{11,}$/)
    expect(url.searchParams.get('text')).toBe(i18n.t('whatsapp.message'))
  })

  it('switches module tabs', async () => {
    render(<App />)
    const tab = screen.getByRole('tab', { name: 'Ventas' })
    await userEvent.click(tab)
    expect(tab).toHaveAttribute('aria-selected', 'true')
    expect(
      await screen.findByText(
        'Si un producto está en varias bodegas, la salida se reparte sola',
        {},
        { timeout: 2000 },
      ),
    ).toBeInTheDocument()
  })
})
