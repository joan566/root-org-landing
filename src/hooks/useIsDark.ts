import { useSyncExternalStore } from 'react'

const isDark = () => document.documentElement.dataset.theme === 'dark'

const subscribe = (onChange: () => void) => {
  const observer = new MutationObserver(onChange)
  observer.observe(document.documentElement, { attributeFilter: ['data-theme'] })
  return () => observer.disconnect()
}

/** Whether the page is showing the dark theme, wherever it is changed from. */
export const useIsDark = () => useSyncExternalStore(subscribe, isDark)
