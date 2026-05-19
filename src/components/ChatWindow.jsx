import { useEffect, useRef } from 'react'
import { useAppState } from '../context/AppContext.jsx'
import AnimatedTypingDots from './AnimatedTypingDots.jsx'
import EmptyState from './EmptyState.jsx'
import MessageBubble from './MessageBubble.jsx'
import MessageInput from './MessageInput.jsx'

/** Main scrollable transcript + composer for the active conversation. */
export default function ChatWindow({ conversationId, composerRef }) {
  const [state, { sendMessage }] = useAppState()
  const scrollRef = useRef(null)

  const messages = state.messagesByConversationId[conversationId] ?? []
  const typing = Boolean(state.typingConversationIds[conversationId])
  const theme = state.preferences.theme

  useEffect(() => {
    const el = scrollRef.current

    if (!el) return

    el.scrollTo({
      top: el.scrollHeight,
      behavior: 'smooth',
    })
  }, [messages.length, typing, conversationId])

  return (
    <section className="relative flex min-h-0 flex-1 flex-col overflow-hidden">
      <div
        ref={scrollRef}
        className="scrollbar-thin mx-auto flex w-full max-w-[924px] flex-1 flex-col overflow-y-auto px-6 pb-10 pt-6 lg:pb-14"
      >
        {messages.length === 0 && !typing ? (
          <EmptyState composerRef={composerRef} />
        ) : (
          messages.map((m) => (
            <MessageBubble key={m.id} message={m} preferenceTheme={theme} />
          ))
        )}

        {typing ? (
          <div aria-live="polite" className="mb-16 flex-none">
            <div className="flex gap-4">
              <div className="mt-[2px] flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-[var(--stroke)] bg-gradient-to-br from-teal-200/95 via-teal-200/85 to-[#94adfd] text-sm font-semibold text-[#050913] shadow-lg shadow-teal-500/25">
                FM
              </div>

              <div className="flex items-center rounded-2xl border border-[var(--stroke)] bg-[var(--surface-glass)] px-8 py-6 shadow-[var(--shadow-lg)] backdrop-blur-xl">
                <AnimatedTypingDots />
              </div>
            </div>
          </div>
        ) : null}
      </div>

      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-[120px] z-[1] h-[min(35vh,220px)] bg-gradient-to-t from-[var(--surface-0)] via-[var(--surface-0)]/60 to-transparent"
      />

      <div className="relative z-[2] mx-auto w-full max-w-[924px] px-5 pb-[max(24px,calc(env(safe-area-inset-bottom,0px)+20px))] pt-6 md:px-10">
        <MessageInput
          ref={composerRef}
          disabled={typing}
          onSubmit={(txt) => sendMessage(conversationId, txt)}
        />
      </div>
    </section>
  )
}
