import { useAppState } from '../context/AppContext.jsx'
import { deriveCollapseTitle } from '../utils/deriveTitle.js'
import { IconChevronDown, IconChevronRight } from './Icons.jsx'

/**
 * Animated markdown shell for assistant messages.
 * Persisted collapsed state keyed by assistant message id.
 */
export default function CollapsibleResponse({ messageId, markdown, children }) {
  const [state, { setCollapsedForMessage }] = useAppState()
  /** true when body should be folded */
  const collapsed = Boolean(state.collapsedByMessageId[messageId])

  function toggle() {
    setCollapsedForMessage(messageId, !collapsed)
  }

  const headline = deriveCollapseTitle(markdown)

  return (
    <div className="rounded-[18px] border border-[var(--stroke)] bg-[var(--surface-glass)]/80 shadow-[var(--shadow-lg)] backdrop-blur-xl transition-[border-color] duration-200">
      <button
        type="button"
        onClick={toggle}
        aria-expanded={!collapsed}
        className="flex w-full items-center gap-2 rounded-[18px] px-3 py-3 text-left text-[15px] font-medium tracking-tight text-[var(--text)] transition-colors hover:bg-white/5 lg:gap-3 lg:py-3.5"
      >
        <span
          className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[var(--stroke)] bg-white/5 text-[color:var(--muted)] shadow-inner shadow-black/20"
          aria-hidden
        >
          {collapsed ? (
            <IconChevronRight className="h-4 w-4" />
          ) : (
            <IconChevronDown className="h-4 w-4" />
          )}
        </span>
        <span className="line-clamp-2 min-w-0 flex-1 pr-10">{headline}</span>
        <kbd className="hidden rounded-full border border-white/15 bg-black/35 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-[var(--muted)] sm:inline">
          Fold
        </kbd>
      </button>
      <div
        className="grid px-px transition-[grid-template-rows] duration-300 ease-[cubic-bezier(0.4,0.0,0.2,1)]"
        style={{ gridTemplateRows: collapsed ? '0fr' : '1fr' }}
      >
        <div className="min-h-0 overflow-hidden">
          <div className="border-t border-[var(--stroke)] px-4 pb-4 pt-2 opacity-100 transition-opacity duration-200">
            <div className="max-w-none">{children}</div>
          </div>
        </div>
      </div>
    </div>
  )
}
