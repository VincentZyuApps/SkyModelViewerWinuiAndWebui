export const BROWSER_COMPAT_NOTICE_KEY = 'sky-model-viewer-browser-compat-dismissed'

type NoticeStorage = Pick<Storage, 'getItem' | 'setItem'>

export function isBrowserCompatNoticeDismissed(storage?: NoticeStorage) {
  try {
    return (storage ?? localStorage).getItem(BROWSER_COMPAT_NOTICE_KEY) === 'true'
  } catch {
    return false
  }
}

export function saveBrowserCompatNoticeDismissed(storage?: NoticeStorage) {
  try {
    (storage ?? localStorage).setItem(BROWSER_COMPAT_NOTICE_KEY, 'true')
  } catch {
    // storage is optional
  }
}

export function initBrowserCompatNotice() {
  const panel = document.querySelector<HTMLElement>('#browser-compat-notice')
  if (!panel) return
  const root = panel
  const checkbox = root.querySelector<HTMLInputElement>('#compat-dont-show')!
  const confirm = root.querySelector<HTMLButtonElement>('#compat-confirm')!
  const backdrop = root.querySelector<HTMLElement>('[data-compat-close]')!
  if (isBrowserCompatNoticeDismissed()) return
  const previousFocus = document.activeElement instanceof HTMLElement ? document.activeElement : null
  root.hidden = false
  confirm.focus()

  function onKeydown(event: KeyboardEvent) {
    if (event.key === 'Escape') {
      event.preventDefault()
      event.stopPropagation()
      close()
      return
    }
    if (event.key !== 'Tab') return
    const focusable = [checkbox, confirm]
    const index = focusable.indexOf(document.activeElement as HTMLInputElement | HTMLButtonElement)
    if (event.shiftKey && index <= 0) {
      event.preventDefault()
      confirm.focus()
    } else if (!event.shiftKey && index === focusable.length - 1) {
      event.preventDefault()
      checkbox.focus()
    }
  }

  function close() {
    if (checkbox.checked) saveBrowserCompatNoticeDismissed()
    root.hidden = true
    document.removeEventListener('keydown', onKeydown)
    previousFocus?.focus()
  }

  confirm.addEventListener('click', close)
  backdrop.addEventListener('click', close)
  document.addEventListener('keydown', onKeydown)
}
