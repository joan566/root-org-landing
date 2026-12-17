/** Paths of the legal pages. Netlify serves index.html for them (public/_redirects). */
export const legalPaths = { terms: '/terminos', privacy: '/privacidad' } as const

export type LegalDoc = keyof typeof legalPaths

/** The legal page a path points to, or null for the home page. */
export const legalDocFor = (pathname: string): LegalDoc | null => {
  const path = pathname.replace(/\/+$/, '') || '/'
  const entry = Object.entries(legalPaths).find(([, p]) => p === path)
  return entry ? (entry[0] as LegalDoc) : null
}
