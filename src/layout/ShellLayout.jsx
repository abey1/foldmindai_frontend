import { Outlet, useLocation, useNavigate } from 'react-router-dom'

import { useRef } from 'react'

import { useAppState } from '../context/AppContext.jsx'





import Sidebar from '../components/Sidebar.jsx'
import Topbar from '../components/Topbar.jsx'

import useKeyboardShortcuts from '../hooks/useKeyboardShortcuts.js'

export default function ShellLayout() {
  const [state, actions] = useAppState()

  const navigate = useNavigate()

  const location = useLocation()

  const searchRef = useRef(null)

  const chatId =
    location.pathname.startsWith('/chat/')
      ? location.pathname.slice(6).split('/')[0]
      : ''

  const activeConv = state.conversations.find((c) => c.id === chatId)

  useKeyboardShortcuts({
    searchRef,
    onNewChat: () => {
      const conv = actions.createConversation()

      navigate(`/chat/${conv.id}`)
      actions.setMobileSidebarOpen(false)
    },

    onToggleSidebarRail: () =>
      actions.setSidebarCollapsed(!state.preferences.sidebarCollapsed),

    onCloseMobileSidebar: () => actions.setMobileSidebarOpen(false),
  })

  const narrow = state.preferences.sidebarCollapsed

  const showOverlay =
    state.mobileSidebarOpen ? 'opacity-100' : 'pointer-events-none opacity-0'

  return (
    <div className="relative flex min-h-0 flex-1 w-full bg-[color:var(--surface-0)] text-[color:var(--text)]">
      <button
        type="button"
        aria-label="Close menu overlay"
        className={`fixed inset-0 z-40 bg-black/60 transition-opacity duration-300 ease-out lg:hidden ${showOverlay}`}
        tabIndex={-1}
        onClick={() => actions.setMobileSidebarOpen(false)}
      />

      <Sidebar
        searchRef={searchRef}
        collapsed={narrow}
        openMobile={state.mobileSidebarOpen}
        onCloseMobile={() => actions.setMobileSidebarOpen(false)}
      />

      <div className="relative z-10 flex min-h-0 min-w-0 flex-1 flex-col">
        <Topbar
          conversationTitle={activeConv?.title ?? ''}
          sidebarCollapsed={narrow}
          onToggleSidebarCollapsed={() =>
            actions.setSidebarCollapsed(!state.preferences.sidebarCollapsed)}
          onOpenMobileSidebar={() => actions.setMobileSidebarOpen(true)}
        />

        <main className="flex min-h-0 flex-1 flex-col overflow-hidden">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
