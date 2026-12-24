const trimSlash = (s: string) => s.replace(/\/+$/, '')

const appBase = trimSlash(import.meta.env.VITE_APP_URL ?? 'http://localhost:5000')
/** Base URL of root-org-backend (public reviews, sign-in to write one). */
export const apiBase = trimSlash(import.meta.env.VITE_API_URL ?? 'http://localhost:8080')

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

const whatsappNumber = import.meta.env.VITE_WHATSAPP_NUMBER ?? '573015174759'

/** Opens a WhatsApp chat with the contact number and `text` already written. */
export const whatsappUrl = (text: string) =>
  `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(text)}`
