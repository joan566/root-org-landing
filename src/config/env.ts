const trimSlash = (s: string) => s.replace(/\/+$/, '')

const appBase = trimSlash(import.meta.env.VITE_APP_URL ?? 'http://localhost:5000')
const hashRouting = (import.meta.env.VITE_APP_HASH_ROUTING ?? 'true') !== 'false'

/** A route of the Flutter web app (root-org-frontend), e.g. `/auth/sign-in`. */
export const appUrl = (path: string) => `${appBase}${hashRouting ? '/#' : ''}${path}`

/** Mirrors `AuthRoutes` in root-org-frontend/lib/features/auth/presentation/routes/auth_routes.dart. */
export const links = {
  app: appUrl('/'),
  signIn: appUrl('/auth/sign-in'),
  register: appUrl('/auth/register'),
  contact: `mailto:${import.meta.env.VITE_CONTACT_EMAIL ?? 'contacto@rootorg.app'}`,
}
