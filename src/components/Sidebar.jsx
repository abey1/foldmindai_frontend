import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useMemo, useState } from 'react'
import { STORAGE_VERSION } from '../data/mockData.js'
import { useAppState } from '../context/AppContext.jsx'
import { getConversationBuckets, sortBucketKeys } from '../utils/conversationGroups.js'
import SidebarConversationItem from './SidebarConversationItem.jsx'
import UserProfileCard from './UserProfileCard.jsx'
import { IconGear, IconPlus, IconSearch, IconUser } from './Icons.jsx'

export default function Sidebar({ searchRef, collapsed, openMobile, onCloseMobile }) {
  const navigate = useNavigate()
  const location = useLocation()
  const [state, api] = useAppState()
  const [q, setQ] = useState('')

  const activeId =
    location.pathname.startsWith('/chat/')
      ? location.pathname.slice(6).split('/')[0]
      : ''

  const bucketFor = useMemo(() => getConversationBuckets(), [])

  const filtered = useMemo(() => {
    const needle = q.trim().toLowerCase()
    return state.conversations.filter((c) => {
      if (!needle) return true
      return String(c.title ?? '').toLowerCase().includes(needle)
    })
  }, [q, state.conversations])

  const buckets = useMemo(() => {
    /** @type {Record<string, typeof state.conversations>} */
    const out = {}

    for (const c of filtered) {
      const key = bucketFor(Date.parse(c.updatedAt))
      if (!out[key]) out[key] = []
      out[key].push(c)
    }
    return out
  }, [bucketFor, filtered])

  const orderedKeys = useMemo(() => {
    const keys = Object.keys(buckets).filter((k) => (buckets[k]?.length ?? 0) > 0)

    return sortBucketKeys(keys)
  }, [buckets])

  const railClass = collapsed ? 'w-[108px]' : 'w-[min(320px,calc(100vw-80px))]'
  const slideClass = openMobile ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'

  function newChat() {
    const conv = api.createConversation()

    navigate(`/chat/${conv.id}`)
    onCloseMobile?.()
  }

  function selectConversation(id) {
    navigate(`/chat/${id}`)
    onCloseMobile?.()
  }

  function onLogout() {
    try {
      window.localStorage.removeItem(STORAGE_VERSION)
    } catch {
      /* ignore */
    }
    navigate('/', { replace: true })
    window.location.reload()
  }

  const padX = collapsed ? 'px-3' : 'px-6'

  const searchCls = collapsed
    ? 'sr-only'
    : 'w-full rounded-2xl border border-[var(--stroke)] bg-white/[0.04] py-3 pl-[44px] pr-4 text-sm text-[color:color-mix(in_oklab,var(--text)_93%,transparent)] outline-none placeholder:text-[color:color-mix(in_oklab,var(--muted)_90%,transparent)] focus:border-teal-200/55 focus:ring-2 focus:ring-teal-200/[0.18]'

  return (
    <aside
      className={`fixed inset-y-0 left-0 z-50 flex h-dvh flex-col border-r border-[var(--stroke)] bg-[color:color-mix(in_oklab,var(--surface-1)_93%,transparent)] backdrop-blur-xl transition-transform duration-300 lg:relative ${railClass} ${slideClass}`}
    >
      <div className={`flex-none border-b border-[var(--stroke)] pb-7 pt-7 ${padX}`}>
        {!collapsed ? (
          <Link
            to="/"
            className="mb-[18px] flex items-center gap-3"
            onClick={() => onCloseMobile?.()}
          >
            <span className="inline-flex size-11 items-center justify-center rounded-[18px] bg-gradient-to-br from-teal-200 to-[#88b4ff] text-[13px] font-black text-neutral-950 shadow-lg">
              FM
            </span>

            <div className="min-w-0">
              <div className="text-gradient-mind text-xl font-semibold">FoldMind AI</div>

              <div className="mt-px text-[11px] font-semibold uppercase tracking-[0.45em] text-[color:var(--muted)]">
                workspace
              </div>
            </div>
          </Link>
        ) : (
          <div className="mb-[26px] flex justify-center">
            <span className="inline-flex size-[46px] items-center justify-center rounded-[18px] bg-gradient-to-br from-teal-200 to-[#88b4ff] text-[12px] font-black">
              FM
            </span>
          </div>
        )}

        <button
          type="button"
          className='glass-panel mb-6 inline-flex w-full items-center justify-center gap-[10px] rounded-[18px] px-4 py-3 text-sm font-semibold'
          onClick={newChat}
        >
          <IconPlus className="size-[18px]" />
          {!collapsed ? 'New chat' : null}
          {collapsed ? <span className="sr-only">New chat</span> : null}
        </button>

        <div className="relative">
          {!collapsed ? (
            <IconSearch
              aria-hidden
              className='pointer-events-none absolute left-[14px] top-1/2 size-[17px] -translate-y-1/2 text-[color:var(--muted)]'
            />
          ) : null}
          <input
            ref={searchRef}
            value={q}
            onChange={(e) => setQ(e.target.value)}
            aria-label="Search conversations"
            placeholder="Search threads"
            className={searchCls}
          />
        </div>
      </div>

      <nav
        aria-label="Conversations"
        className={`scrollbar-thin flex min-h-0 flex-1 flex-col gap-3 overflow-y-auto ${padX} py-4`}
      >
        {collapsed ? (
          filtered.map((c) => (
            <SidebarConversationItem
              key={c.id}
              active={activeId === c.id}
              narrow
              conversation={c}
              onSelect={() => selectConversation(c.id)}
              onRename={(title) => api.renameConversation(c.id, title)}
              onDelete={() => api.deleteConversation(c.id)}
              onTogglePin={() => api.togglePinned(c.id)}
              onToggleFavorite={() => api.toggleFavorite(c.id)}
            />
          ))
        ) : orderedKeys.length ? (
          orderedKeys.map((label) => (
            <section key={label}>
              <h2 className="mb-[10px] pl-1 text-[11px] font-black uppercase tracking-[0.42em] text-[color:color-mix(in_oklab,var(--muted)_93%,transparent)]">
                {label}
              </h2>

              <div className="flex flex-col gap-3 pb-6">
                {(buckets[label] ?? []).map((c) => (
                  <SidebarConversationItem
                    key={c.id}
                    active={activeId === c.id}
                    narrow={false}
                    conversation={c}
                    onSelect={() => selectConversation(c.id)}
                    onRename={(title) => api.renameConversation(c.id, title)}
                    onDelete={() => api.deleteConversation(c.id)}
                    onTogglePin={() => api.togglePinned(c.id)}
                    onToggleFavorite={() => api.toggleFavorite(c.id)}
                  />
                ))}
              </div>
            </section>
          ))
        ) : (
          <p className="px-3 py-8 text-center text-[13px] text-[color:color-mix(in_oklab,var(--muted)_93%,transparent)]">
            No threads match “{q.trim()}”.
          </p>
        )}
      </nav>

      {!collapsed ? (
        <UserProfileCard user={state.user} onLogout={onLogout} onNavigate={onCloseMobile} />
      ) : (
        <div className="mt-auto flex flex-col gap-2 border-t border-[var(--stroke)] p-3">
          <Link
            to="/settings"
            className="mx-auto inline-flex size-11 items-center justify-center rounded-xl border border-[var(--stroke)] bg-white/[0.04] text-[color:color-mix(in_oklab,var(--text)_93%,transparent)] hover:bg-white/[0.07]"
            aria-label="Settings"
            onClick={() => onCloseMobile?.()}
          >
            <IconGear className="size-[18px]" />
          </Link>
          <Link
            to="/profile"
            className="mx-auto inline-flex size-11 items-center justify-center rounded-xl border border-[var(--stroke)] bg-white/[0.04] text-[color:color-mix(in_oklab,var(--text)_93%,transparent)] hover:bg-white/[0.07]"
            aria-label="Profile"
            onClick={() => onCloseMobile?.()}
          >
            <IconUser className="size-[18px]" />
          </Link>
        </div>
      )}
    </aside>
  )
}
