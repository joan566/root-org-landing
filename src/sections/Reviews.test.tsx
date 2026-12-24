import { act, render, screen, waitFor, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import i18n from '@/i18n'
import { useReviews } from '@/hooks/useReviews'
import { Reviews } from './Reviews'

function Section() {
  const { state, load, retry } = useReviews()
  return <Reviews state={state} load={load} retry={retry} />
}

const json = (body: unknown, status = 200) =>
  new Response(body === undefined ? null : JSON.stringify(body), { status })

const published = {
  total: 2,
  average: 3.5,
  distribution: { '5': 1, '2': 1 },
  items: [
    {
      id: 2,
      authorName: 'Luis P.',
      jobTitle: 'Bodega',
      organizationName: 'Ferretería Andina',
      rating: 2,
      comment: 'Le falta el reporte que necesito.',
      createdAt: '2026-11-20T10:00:00Z',
      updatedAt: '2026-11-20T10:00:00Z',
    },
    {
      id: 1,
      authorName: 'María G.',
      jobTitle: null,
      organizationName: null,
      rating: 5,
      comment: 'Los traslados por fin cuadran.',
      createdAt: '2026-11-10T10:00:00Z',
      updatedAt: '2026-11-10T10:00:00Z',
    },
  ],
}

type Route = (url: string, init?: RequestInit) => Response | undefined
let routes: Route[]
const fetchMock = vi.fn(async (url: string, init?: RequestInit) => {
  for (const r of routes) {
    const res = r(url, init)
    if (res) return res
  }
  throw new TypeError('offline')
})

const on =
  (method: string, path: string, res: () => Response): Route =>
  (url, init) =>
    url.includes(path) && (init?.method ?? 'GET') === method ? res() : undefined

describe('Reviews', () => {
  beforeEach(async () => {
    await act(() => i18n.changeLanguage('es'))
    routes = []
    fetchMock.mockClear()
    vi.stubGlobal('fetch', fetchMock)
  })
  afterEach(() => vi.unstubAllGlobals())

  it('shows every published review, including bad ones, with the real average', async () => {
    routes.push(on('GET', '/public/reviews', () => json(published)))
    render(<Section />)
    expect(await screen.findByText('Le falta el reporte que necesito.')).toBeInTheDocument()
    expect(screen.getByText('Los traslados por fin cuadran.')).toBeInTheDocument()
    expect(screen.getByText('3,5')).toBeInTheDocument()
    expect(screen.getByText('2 opiniones')).toBeInTheDocument()
    expect(screen.getByText('Bodega · Ferretería Andina')).toBeInTheDocument()
  })

  it('has an honest empty state instead of placeholder testimonials', async () => {
    routes.push(
      on('GET', '/public/reviews', () =>
        json({ total: 0, average: null, distribution: {}, items: [] }),
      ),
    )
    render(<Section />)
    expect(await screen.findByText('Aún no hay opiniones')).toBeInTheDocument()
  })

  it('says so when the backend is unreachable', async () => {
    render(<Section />)
    expect(await screen.findByText(/No pudimos cargar las opiniones/)).toBeInTheDocument()
  })

  it('lets a verified customer sign in, publish and then signs out', async () => {
    let saved: unknown
    routes.push(
      on('GET', '/public/reviews', () => json(published)),
      on('POST', '/auth/login', () => json({ token: 'jwt', refreshToken: 'rt' })),
      on('GET', '/reviews/me', () =>
        json({
          verified: true,
          displayName: 'Ana R.',
          organizations: [{ id: 4, name: 'Tienda Sur' }],
          review: null,
        }),
      ),
      (url, init) => {
        if (!url.includes('/reviews/me') || init?.method !== 'PUT') return undefined
        saved = JSON.parse(String(init.body))
        expect(new Headers(init.headers).get('Authorization')).toBe('Bearer jwt')
        return json({ verified: true, displayName: 'Ana R.', organizations: [], review: saved })
      },
      on('POST', '/auth/logout', () => json({})),
    )
    const user = userEvent.setup()
    render(<Section />)
    await user.click(await screen.findByRole('button', { name: /Dar mi opinión/ }))

    const dialog = screen.getByRole('dialog')
    await user.type(within(dialog).getByLabelText('Correo'), 'ana@tienda.co')
    await user.type(within(dialog).getByLabelText('Contraseña'), 'secreta123')
    await user.click(within(dialog).getByRole('button', { name: /Continuar/ }))

    expect(await within(dialog).findByText('Opinas como Ana R.')).toBeInTheDocument()
    await user.click(within(dialog).getByLabelText('4 estrellas'))
    await user.type(within(dialog).getByLabelText('Comentario'), 'Muy útil para el mostrador.')
    await user.selectOptions(
      within(dialog).getByLabelText('Organización que se muestra'),
      'Tienda Sur',
    )
    await user.click(within(dialog).getByRole('button', { name: 'Publicar opinión' }))

    expect(await within(dialog).findByText(/ya está publicada/)).toBeInTheDocument()
    expect(saved).toEqual({
      rating: 4,
      comment: 'Muy útil para el mostrador.',
      jobTitle: null,
      organizationUnitId: 4,
    })

    await user.click(within(dialog).getAllByRole('button', { name: 'Cerrar' })[0])
    await waitFor(() =>
      expect(fetchMock).toHaveBeenCalledWith(
        expect.stringContaining('/auth/logout'),
        expect.anything(),
      ),
    )
  })

  it('tells someone without an active organization that only customers can review', async () => {
    routes.push(
      on('GET', '/public/reviews', () => json(published)),
      on('POST', '/auth/login', () => json({ token: 'jwt', refreshToken: 'rt' })),
      on('GET', '/reviews/me', () =>
        json({ verified: false, displayName: 'X', organizations: [], review: null }),
      ),
      on('POST', '/auth/logout', () => json({})),
    )
    const user = userEvent.setup()
    render(<Section />)
    await user.click(await screen.findByRole('button', { name: /Dar mi opinión/ }))
    const dialog = screen.getByRole('dialog')
    await user.type(within(dialog).getByLabelText('Correo'), 'x@y.co')
    await user.type(within(dialog).getByLabelText('Contraseña'), 'secreta123')
    await user.click(within(dialog).getByRole('button', { name: /Continuar/ }))
    expect(await within(dialog).findByText(/solo de clientes/)).toBeInTheDocument()
  })

  it('shows a clear message on wrong credentials', async () => {
    routes.push(
      on('GET', '/public/reviews', () => json(published)),
      on('POST', '/auth/login', () => json({ message: 'x' }, 401)),
    )
    const user = userEvent.setup()
    render(<Section />)
    await user.click(await screen.findByRole('button', { name: /Dar mi opinión/ }))
    const dialog = screen.getByRole('dialog')
    await user.type(within(dialog).getByLabelText('Correo'), 'x@y.co')
    await user.type(within(dialog).getByLabelText('Contraseña'), 'mal')
    await user.click(within(dialog).getByRole('button', { name: /Continuar/ }))
    expect(await within(dialog).findByRole('alert')).toHaveTextContent(
      'Correo o contraseña incorrectos.',
    )
  })

  it.each([
    [401, 'EMAIL_NOT_VERIFIED', 'Confirma tu correo en la app de RootOrg'],
    [429, 'TOO_MANY_ATTEMPTS', 'Demasiados intentos de inicio de sesión'],
  ])('explains a %i %s at sign-in', async (status, error, text) => {
    routes.push(
      on('GET', '/public/reviews', () => json(published)),
      on('POST', '/auth/login', () => json({ error, message: 'x' }, status)),
    )
    const user = userEvent.setup()
    render(<Section />)
    await user.click(await screen.findByRole('button', { name: /Dar mi opinión/ }))
    const dialog = screen.getByRole('dialog')
    await user.type(within(dialog).getByLabelText('Correo'), 'x@y.co')
    await user.type(within(dialog).getByLabelText('Contraseña'), 'secreta123')
    await user.click(within(dialog).getByRole('button', { name: /Continuar/ }))
    expect(await within(dialog).findByRole('alert')).toHaveTextContent(text)
  })
})
