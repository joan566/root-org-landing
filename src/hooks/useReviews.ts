import { useCallback, useEffect, useState } from 'react'
import { reviewsApi, type PublicReviews } from '@/lib/reviewsApi'

export type ReviewsState =
  { status: 'loading' } | { status: 'error' } | { status: 'ready'; data: PublicReviews }

const HASH = '#reviews'

/**
 * The published reviews and whether to show their section: an empty one only takes trust away, so it
 * waits for the first review. The /#reviews link opens it anyway, for customers who come to write one.
 */
export function useReviews() {
  const [state, setState] = useState<ReviewsState>({ status: 'loading' })
  const [shown, setShown] = useState(() => window.location.hash === HASH)

  const load = useCallback(() => {
    reviewsApi
      .list()
      .then((data) => {
        setState({ status: 'ready', data })
        if (data.total > 0) setShown(true)
      })
      .catch(() => setState({ status: 'error' }))
  }, [])
  const retry = useCallback(() => {
    setState({ status: 'loading' })
    load()
  }, [load])

  useEffect(load, [load])

  useEffect(() => {
    const onHash = () => window.location.hash === HASH && setShown(true)
    window.addEventListener('hashchange', onHash)
    return () => window.removeEventListener('hashchange', onHash)
  }, [])

  // The browser looked for the section before it was on the page.
  useEffect(() => {
    if (shown && window.location.hash === HASH)
      document.getElementById(HASH.slice(1))?.scrollIntoView?.()
  }, [shown])

  return { state, shown, load, retry }
}
