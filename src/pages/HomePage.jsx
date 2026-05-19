import { useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import EmptyState from '../components/EmptyState.jsx'
import MessageInput from '../components/MessageInput.jsx'
import { useAppState } from '../context/AppContext.jsx'

/** Landing at `/`; URL stays `/` until you send, then `/chat/:id`. */
export default function HomePage() {
  const [, api] = useAppState()
  const navigate = useNavigate()
  const composerRef = useRef(null)

  function handleSubmit(txt) {
    const conv = api.createConversation()

    api.sendMessage(conv.id, txt)
    navigate(`/chat/${conv.id}`)
  }

  return (
    <section className="relative flex min-h-0 flex-1 flex-col overflow-hidden">
      <div className="scrollbar-thin mx-auto flex w-full max-w-[924px] flex-1 flex-col overflow-y-auto px-6 pb-10 pt-6 lg:pb-14">
        <EmptyState composerRef={composerRef} />
      </div>

      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-[120px] z-[1] h-[min(35vh,220px)] bg-gradient-to-t from-[var(--surface-0)] via-[var(--surface-0)]/60 to-transparent"
      />

      <div className="relative z-[2] mx-auto w-full max-w-[924px] px-5 pb-[max(24px,calc(env(safe-area-inset-bottom,0px)+20px))] pt-6 md:px-10">
        <MessageInput ref={composerRef} onSubmit={handleSubmit} />
      </div>
    </section>
  )
}
