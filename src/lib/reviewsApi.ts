import { apiBase } from '@/config/env'

/** Mirrors PublicReviewsInfo in root-org-backend (core/ProductReview). */
export type PublicReview = {
  id: number
  authorName: string
  jobTitle: string | null
  organizationName: string | null
  rating: number
  comment: string
  createdAt: string
  updatedAt: string
}

export type PublicReviews = {
  total: number
  average: number | null
  /** Reviews per number of stars, keys "1".."5". */
  distribution: Record<string, number>
  items: PublicReview[]
}

export type ReviewOrganization = { id: number; name: string }

export type MyReview = {
  verified: boolean
  displayName: string
  organizations: ReviewOrganization[]
  review: {
    rating: number
    comment: string
    jobTitle: string | null
    organizationUnitId: number | null
  } | null
}

export type ReviewDraft = {
  rating: number
  comment: string
  jobTitle: string
  organizationUnitId: number | null
}

export type Session = { token: string; refreshToken: string }

/** Why a call failed, so the UI can pick its own (translated) message. */
export type ApiErrorKind =
  'credentials' | 'unverified' | 'tooMany' | 'forbidden' | 'invalid' | 'network'

export class ApiError extends Error {
  readonly kind: ApiErrorKind
  constructor(kind: ApiErrorKind) {
    super(kind)
    this.kind = kind
  }
}

const kindOf = (status: number, code?: unknown): ApiErrorKind =>
  status === 429
    ? 'tooMany'
    : status === 401 && code === 'EMAIL_NOT_VERIFIED'
      ? 'unverified'
      : status === 401
        ? 'credentials'
        : status === 403
          ? 'forbidden'
          : status === 400
            ? 'invalid'
            : 'network'

async function call<T>(path: string, init: RequestInit = {}, token?: string): Promise<T> {
  let res: Response
  try {
    res = await fetch(`${apiBase}${path}`, {
      ...init,
      headers: {
        Accept: 'application/json',
        ...(init.body ? { 'Content-Type': 'application/json' } : {}),
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
      },
    })
  } catch {
    throw new ApiError('network')
  }
  if (!res.ok) {
    const body = (await res.json().catch(() => null)) as { error?: unknown } | null
    throw new ApiError(kindOf(res.status, body?.error))
  }
  return (res.status === 204 ? undefined : await res.json()) as T
}

export const reviewsApi = {
  list: (limit = 12) => call<PublicReviews>(`/api/v1/public/reviews?limit=${limit}`),

  signIn: async (email: string, password: string): Promise<Session> => {
    const r = await call<{ token: string; refreshToken: string }>('/api/v1/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    })
    return { token: r.token, refreshToken: r.refreshToken }
  },

  /** Ends the session opened here; the landing never keeps it. Failures are ignored. */
  signOut: (s: Session) =>
    call(
      '/api/v1/auth/logout',
      {
        method: 'POST',
        body: JSON.stringify({ refreshToken: s.refreshToken }),
      },
      s.token,
    ).catch(() => undefined),

  mine: (s: Session) => call<MyReview>('/api/v1/reviews/me', {}, s.token),

  save: (s: Session, d: ReviewDraft) =>
    call<MyReview>(
      '/api/v1/reviews/me',
      {
        method: 'PUT',
        body: JSON.stringify({
          rating: d.rating,
          comment: d.comment.trim(),
          jobTitle: d.jobTitle.trim() || null,
          organizationUnitId: d.organizationUnitId,
        }),
      },
      s.token,
    ),

  remove: (s: Session) => call<void>('/api/v1/reviews/me', { method: 'DELETE' }, s.token),
}
