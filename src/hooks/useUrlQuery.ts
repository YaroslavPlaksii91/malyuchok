'use client'

import { useSearchParams } from 'next/navigation'
import { useEffect, useMemo, useSyncExternalStore } from 'react'

const CHANGE_EVENT = 'urlquerychange'

function notify() {
  window.dispatchEvent(new Event(CHANGE_EVENT))
}

function subscribe(onChange: () => void) {
  window.addEventListener(CHANGE_EVENT, onChange)
  return () => window.removeEventListener(CHANGE_EVENT, onChange)
}

export type QueryChanges = Record<string, string | undefined>

/*
 * Query parameters for static pages. useSearchParams would leave everything that depends on it out
 * of the prepared HTML, this hook renders with an empty query first and applies the real one later.
 * Needs UrlQueryListener on the page.
 */
export function useUrlQuery() {
  const search = useSyncExternalStore(
    subscribe,
    () => window.location.search,
    () => '',
  )
  const query = useMemo(() => new URLSearchParams(search), [search])

  function updateQuery(changes: QueryChanges) {
    const next = new URLSearchParams(window.location.search)
    for (const [key, value] of Object.entries(changes)) {
      if (value) next.set(key, value)
      else next.delete(key)
    }
    window.history.replaceState(null, '', next.size ? `?${next}` : window.location.pathname)
    notify()
  }

  return [query, updateQuery] as const
}

/* Reports query changes made by links and by the back button. Wrap it in Suspense */
export function UrlQueryListener() {
  const searchParams = useSearchParams()
  useEffect(notify, [searchParams])
  return null
}
