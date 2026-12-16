import { describe, expect, it } from 'vitest'
import {
  BROWSER_COMPAT_NOTICE_KEY,
  isBrowserCompatNoticeDismissed,
  saveBrowserCompatNoticeDismissed,
} from '../src/browser-compat-notice'

function memoryStorage() {
  const values = new Map<string, string>()
  return {
    getItem: (key: string) => values.get(key) ?? null,
    setItem: (key: string, value: string) => { values.set(key, value) },
  }
}

describe('browser compatibility notice preference', () => {
  it('shows by default and remembers dismissal', () => {
    const storage = memoryStorage()
    expect(isBrowserCompatNoticeDismissed(storage)).toBe(false)
    saveBrowserCompatNoticeDismissed(storage)
    expect(storage.getItem(BROWSER_COMPAT_NOTICE_KEY)).toBe('true')
    expect(isBrowserCompatNoticeDismissed(storage)).toBe(true)
  })

  it('keeps showing when storage is unavailable', () => {
    const storage = {
      getItem: () => { throw new Error('blocked') },
      setItem: () => { throw new Error('blocked') },
    }
    expect(isBrowserCompatNoticeDismissed(storage)).toBe(false)
    expect(() => saveBrowserCompatNoticeDismissed(storage)).not.toThrow()
  })
})
