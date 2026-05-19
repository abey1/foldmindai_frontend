import { IconPencil, IconPin, IconStar, IconTrash } from './Icons.jsx'

export default function SidebarConversationItem({
  active,
  narrow,
  conversation,
  onSelect,
  onRename,
  onDelete,
  onTogglePin,
  onToggleFavorite,
}) {
  const label = conversation.title?.trim() || 'Untitled chat'
  const initials = label
    .split(/\s+/)
    .filter(Boolean)
    .map((p) => p[0])
    .join('')
    .slice(0, 2)
    .toUpperCase()

  const tip = `${label}${conversation.pinned ? ' · pinned' : ''}${conversation.favorite ? ' · starred' : ''}`

  return (
    <div
      className={`group/nav relative rounded-2xl border transition-[background,border,box-shadow] ${
        active
          ? 'border-teal-200/45 bg-gradient-to-br from-teal-200/[0.13] via-white/[0.04] to-[#93baff]/13 shadow-inner ring-1 ring-teal-200/25'
          : 'border-transparent hover:border-teal-200/[0.18] hover:bg-white/[0.05] dark:hover:bg-white/[0.035]'
      }`}
    >
      <div className="flex items-stretch gap-[2px] pr-2">
        <button
          type="button"
          title={narrow ? tip : undefined}
          onClick={onSelect}
          className="flex min-w-0 flex-1 items-center gap-3 rounded-2xl py-3 pl-3 text-left"
        >
          <span className="flex size-[34px] shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-teal-200/90 via-teal-200/[0.55] to-[#93b5ff]/72 text-[12px] font-bold text-[#050914] shadow-sm shadow-teal-400/35">
            {initials}
          </span>
          {!narrow ? (
            <span className="min-w-0 flex-1 truncate text-[13.65px] font-medium text-[color:color-mix(in_oklab,var(--text)_93%,transparent)]">
              {label}
            </span>
          ) : (
            <span className="sr-only">{tip}</span>
          )}
          {!narrow && (
            <span className="flex shrink-0 items-center gap-[3px] text-teal-200/95">
              {conversation.pinned ? <IconPin className="size-[15px]" aria-hidden /> : null}
              {conversation.favorite ? (
                <IconStar className="size-[15px] text-amber-200/90" aria-hidden />
              ) : null}
            </span>
          )}
        </button>

        {!narrow ? (
          <div className="flex shrink-0 items-center opacity-85 transition-opacity group-hover/nav:opacity-100">
            <button
              type="button"
              aria-label={conversation.favorite ? 'Remove star' : 'Star chat'}
              className={`inline-flex size-10 items-center justify-center rounded-xl border hover:bg-white/[0.06] ${
                conversation.favorite
                  ? 'border-amber-200/55 text-amber-200'
                  : 'border-transparent text-[color:color-mix(in_oklab,var(--muted)_90%,transparent)] hover:border-[var(--stroke)]'
              }`}
              onClick={(e) => {
                e.preventDefault()
                e.stopPropagation()
                onToggleFavorite?.()
              }}
            >
              <IconStar className="size-4" />
            </button>
            <button
              type="button"
              aria-label={conversation.pinned ? 'Unpin chat' : 'Pin chat'}
              className={`inline-flex size-10 items-center justify-center rounded-xl border hover:bg-white/[0.06] ${
                conversation.pinned ? 'border-teal-200/45 text-teal-200' : 'border-transparent text-[color:color-mix(in_oklab,var(--muted)_90%,transparent)] hover:border-[var(--stroke)]'
              }`}
              onClick={(e) => {
                e.preventDefault()
                e.stopPropagation()
                onTogglePin?.()
              }}
            >
              <IconPin className="size-4 rotate-[-20deg]" />
            </button>
            <button
              type="button"
              aria-label={`Rename "${label}"`}
              className="inline-flex size-10 items-center justify-center rounded-xl border border-transparent text-[color:color-mix(in_oklab,var(--muted)_90%,transparent)] hover:border-[var(--stroke)] hover:bg-white/[0.06]"
              onClick={(e) => {
                e.preventDefault()
                e.stopPropagation()
                const next =
                  typeof window !== 'undefined'
                    ? window.prompt('Conversation title', label)
                    : null
                const cleaned = typeof next === 'string' ? next.trim() : ''
                if (!cleaned) return
                onRename?.(cleaned)
              }}
            >
              <IconPencil className="size-4" />
            </button>
            <button
              type="button"
              aria-label={`Delete "${label}"`}
              className="inline-flex size-10 items-center justify-center rounded-xl border border-transparent text-[color:#f97373]/95 hover:border-red-400/55 hover:bg-red-500/[0.12]"
              onClick={(e) => {
                e.preventDefault()
                e.stopPropagation()
                if (typeof window === 'undefined') return
                if (window.confirm(`Delete conversation “${label}”? This cannot be undone locally.`))
                  onDelete?.()
              }}
            >
              <IconTrash className="size-4" />
            </button>
          </div>
        ) : null}
      </div>
    </div>
  )
}
