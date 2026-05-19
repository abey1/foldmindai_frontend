import { useRef } from 'react'
import { Navigate, useParams } from 'react-router-dom'
import ChatWindow from '../components/ChatWindow.jsx'
import { useAppState } from '../context/AppContext.jsx'

export default function ChatPage() {
  const { conversationId } = useParams()
  const [state] = useAppState()
  const composerRef = useRef(null)

  if (!conversationId) return <Navigate to="/" replace />

  const exists = state.conversations.some((c) => c.id === conversationId)
  if (!exists) return <Navigate to="/" replace />

  return (
    <div className="flex min-h-0 flex-1 flex-col overflow-hidden">
      <ChatWindow conversationId={conversationId} composerRef={composerRef} />
    </div>
  )
}
