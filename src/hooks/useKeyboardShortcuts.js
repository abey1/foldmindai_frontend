import { useEffect } from 'react'

export default function useKeyboardShortcuts({ onNewChat, onToggleSidebarRail, onCloseMobileSidebar, searchRef }) {
  useEffect(() => {
    function onDown(ev) {
      const meta = ev.metaKey || ev.ctrlKey
      if (meta && ev.key.toLowerCase() === 'n') {
        ev.preventDefault()
        onNewChat?.()
        return
      }
      if (meta && ev.key.toLowerCase() === 'k') {
        ev.preventDefault()
        const el = searchRef?.current
        el?.focus()
        el?.select?.()
        return
      }
      const target = ev.target
      const inEditable =
        target instanceof HTMLInputElement ||
        target instanceof HTMLTextAreaElement ||
        target instanceof HTMLSelectElement ||
        (target instanceof HTMLElement && target.isContentEditable)

      if (meta && ev.code === 'BracketLeft') {
        if (inEditable) return
        ev.preventDefault()
        onToggleSidebarRail?.()
      }
      if (ev.key === 'Escape') onCloseMobileSidebar?.()
    }
    window.addEventListener('keydown', onDown)
    return () => window.removeEventListener('keydown', onDown)
  }, [onNewChat, onToggleSidebarRail, onCloseMobileSidebar, searchRef])
}
