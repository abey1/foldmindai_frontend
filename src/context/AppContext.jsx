/* eslint-disable react-refresh/only-export-components -- AppProvider pairs with reducer + helpers in one module */
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useReducer,
  useRef,
} from 'react'
import {
  buildSeedDataset,
  loadStoredStateRaw,
  MOCK_USER,
  persistStateRaw,
} from '../data/mockData.js'
import { createId } from '../utils/id.js'

/** @typedef {ReturnType<buildSeedDataset>['conversations'][number]} Conversation */
/** @typedef {Conversation & { pinned?: boolean, favorite?: boolean }} ConversationMeta */

/**
 * @typedef {{
 *   id: string,
 *   conversationId: string,
 *   role: 'user' | 'assistant',
 *   content: string,
 *   createdAt: string
 * }} ChatMessage
 */

/** @typedef {{ conversations: ConversationMeta[], messagesByConversationId: Record<string, ChatMessage[]>, collapsedByMessageId: Record<string, boolean>, preferences: { theme: 'dark'|'light', sidebarCollapsed: boolean }, user: typeof MOCK_USER, typingConversationIds: Record<string, boolean>, mobileSidebarOpen: boolean }} AppState */

/** @param {ConversationMeta[]} list */
function sortConversations(list) {
  return [...list].sort((a, b) => {
    if (Boolean(a.pinned) !== Boolean(b.pinned)) return a.pinned ? -1 : 1
    if (Boolean(a.favorite) !== Boolean(b.favorite)) return a.favorite ? -1 : 1
    return new Date(b.updatedAt) - new Date(a.updatedAt)
  })
}

function nextTitleFromFirstMessage(draft) {
  const t = draft.trim()
  const head = (t.split('\n')[0] ?? 'New chat').replace(/^[-*#\s`\d.]+\s*/, '')
  const compact = head.length > 72 ? `${head.slice(0, 69)}…` : head
  return compact || 'New chat'
}

/**
 * @param {unknown} raw
 */
function hydrateFromStorage(raw) {
  const seed = buildSeedDataset()
  const record =
    raw && typeof raw === 'object' && !Array.isArray(raw)
      ? /** @type {{ v?: number, conversations?: ConversationMeta[], messagesByConversationId?: Record<string, ChatMessage[]>, collapsedByMessageId?: Record<string, boolean>, preferences?: Partial<AppState['preferences']>, user?: Partial<typeof MOCK_USER> }} */ (
          raw
        )
      : null

  if (!record || record.v !== 3) {
    return {
      user: { ...MOCK_USER },
      conversations: seed.conversations,
      messagesByConversationId: { ...seed.messagesByConversationId },
      collapsedByMessageId: {},
      preferences: {
        theme: /** @type {'dark'} */ ('dark'),
        sidebarCollapsed: false,
      },
    }
  }

  const conversations =
    Array.isArray(record.conversations) && record.conversations.length > 0
      ? /** @type {ConversationMeta[]} */ (record.conversations)
      : seed.conversations

  const messages =
    typeof record.messagesByConversationId === 'object' &&
    record.messagesByConversationId !== null &&
    !Array.isArray(record.messagesByConversationId)
      ? { ...(/** @type {Record<string, ChatMessage[]>} */ (
            record.messagesByConversationId
          )) }
      : {}

  /** @type {Record<string, ChatMessage[]>} */
  const mergedMessages = {}

  const convList = conversations

  for (const conv of convList) {
    const local = messages[conv.id]
    const seeded = seed.messagesByConversationId[conv.id]

    mergedMessages[conv.id] =
      Array.isArray(local) && local.length > 0
        ? local
        : Array.isArray(seeded)
          ? seeded
          : []
  }

  return {
    user: { ...MOCK_USER, ...(record.user ?? {}) },
    conversations: sortConversations(convList),
    messagesByConversationId: mergedMessages,
    collapsedByMessageId:
      typeof record.collapsedByMessageId === 'object' &&
      record.collapsedByMessageId !== null
        ? { ...record.collapsedByMessageId }
        : {},
    preferences: {
      theme: record.preferences?.theme === 'light' ? 'light' : 'dark',
      sidebarCollapsed: Boolean(record.preferences?.sidebarCollapsed),
    },
  }
}




/**
 * @param {AppState} state
 * @param {Action} action
 */
function reducer(state, action) {
  switch (action.type) {
    case 'SET_THEME':
      return {
        ...state,
        preferences: { ...state.preferences, theme: action.theme },
      }
    case 'SET_SIDEBAR_COLLAPSED':
      return {
        ...state,
        preferences: {
          ...state.preferences,
          sidebarCollapsed: action.collapsed,
        },
      }
    case 'SET_MOBILE_SIDEBAR_OPEN':
      return {
        ...state,
        mobileSidebarOpen: Boolean(action.open),
      }
    case 'PATCH_USER':
      return { ...state, user: { ...state.user, ...action.patch } }

    case 'ADD_CONVERSATION': {
      return {
        ...state,
        conversations: sortConversations([
          /** @type {ConversationMeta} */ (action.conversation),
          ...state.conversations,
        ]),
        messagesByConversationId: {
          ...state.messagesByConversationId,
          [/** @type {ConversationMeta} */ (action.conversation).id]: [],
        },
      }
    }

    case 'DELETE_CONVERSATION': {
      const msgs = { ...state.messagesByConversationId }
      delete msgs[action.id]

      const collapsedNext = { ...state.collapsedByMessageId }

      const removedBodies = state.messagesByConversationId[action.id] ?? []

      for (const m of removedBodies) delete collapsedNext[m.id]

      return {
        ...state,
        conversations: sortConversations(
          state.conversations.filter((c) => c.id !== action.id),
        ),
        messagesByConversationId: msgs,
        collapsedByMessageId: collapsedNext,
      }
    }

    case 'RENAME_CONVERSATION':
      return {
        ...state,
        conversations: sortConversations(
          state.conversations.map((c) =>
            c.id === action.id
              ? {
                  ...c,
                  title: action.title,
                  updatedAt: new Date().toISOString(),
                }
              : c,
          ),
        ),
      }

    case 'TOGGLE_PIN':
      return {
        ...state,
        conversations: sortConversations(
          state.conversations.map((c) =>
            c.id === action.id ? { ...c, pinned: !c.pinned } : c,
          ),
        ),
      }

    case 'TOGGLE_FAVORITE':
      return {
        ...state,
        conversations: sortConversations(
          state.conversations.map((c) =>
            c.id === action.id ? { ...c, favorite: !c.favorite } : c,
          ),
        ),
      }

    case 'UPSERT_MESSAGES':
      return {
        ...state,
        messagesByConversationId: {
          ...state.messagesByConversationId,
          [action.conversationId]: action.messages,
        },
      }

    case 'BUMP_CONVERSATION':
      return {
        ...state,
        conversations: sortConversations(
          state.conversations.map((c) =>
            c.id === action.conversationId
              ? { ...c, updatedAt: new Date().toISOString() }
              : c,
          ),
        ),
      }

    case 'AUTO_TITLE':
      return {
        ...state,
        conversations: sortConversations(
          state.conversations.map((c) =>
            c.id === action.conversationId && c.title === 'New chat'
              ? {
                  ...c,
                  title: action.title,
                  updatedAt: new Date().toISOString(),
                }
              : c,
          ),
        ),
      }

    case 'SET_TYPING':
      return {
        ...state,
        typingConversationIds: {
          ...state.typingConversationIds,
          [action.conversationId]: action.on,
        },
      }

    case 'SET_MESSAGE_COLLAPSED':
      return {
        ...state,
        collapsedByMessageId: {
          ...state.collapsedByMessageId,
          [action.messageId]: Boolean(action.collapsed),
        },
      }

    default:
      return state
  }
}

const AppStateContext = createContext(null)

function buildInitialAppStateForRuntime() {
  if (typeof window === 'undefined') {
    return hydrateFromStorage(null)
  }

  return hydrateFromStorage(loadStoredStateRaw())
}

/** @param {{ children: React.ReactNode }} props */
export function AppProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, undefined, () => {
    const core = buildInitialAppStateForRuntime()

    return {
      ...core,
      typingConversationIds: {},
      mobileSidebarOpen: false,
    }
  })

  const stateRef = useRef(state)

  useEffect(() => {
    stateRef.current = state
  }, [state])

  const persistTimer = useRef(0)

  const flushPersist = useCallback(() => {
    persistStateRaw({
      v: 3,
      user: stateRef.current.user,
      conversations: stateRef.current.conversations,
      messagesByConversationId: stateRef.current.messagesByConversationId,
      collapsedByMessageId: stateRef.current.collapsedByMessageId,
      preferences: stateRef.current.preferences,
    })
  }, [])

  useEffect(() => {
    document.documentElement.classList.toggle(
      'dark',
      state.preferences.theme === 'dark',
    )

    window.clearTimeout(persistTimer.current)
    persistTimer.current = window.setTimeout(flushPersist, 140)

    return () => {
      window.clearTimeout(persistTimer.current)
    }
  }, [
    state.conversations,
    state.collapsedByMessageId,
    state.messagesByConversationId,
    state.preferences,
    state.user,
    flushPersist,
  ])

  const createConversation = useCallback((title = 'New chat', opts = {}) => {
    const conversation = /** @type {ConversationMeta} */ ({
      id: createId('conv'),
      title,
      updatedAt: new Date().toISOString(),
      pinned: Boolean(opts?.pinned),
      favorite: Boolean(opts?.favorite),
    })

    dispatch({ type: 'ADD_CONVERSATION', conversation })

    return conversation
  }, [])

  const deleteConversation = useCallback((id) => {
    dispatch({ type: 'DELETE_CONVERSATION', id })
  }, [])

  const renameConversation = useCallback((id, title) => {
    dispatch({ type: 'RENAME_CONVERSATION', id, title })
  }, [])

  const togglePinned = useCallback((id) => {
    dispatch({ type: 'TOGGLE_PIN', id })
  }, [])

  const toggleFavorite = useCallback((id) => {
    dispatch({ type: 'TOGGLE_FAVORITE', id })
  }, [])

  /** @type {(conversationId: string, body: string) => void} */
  const sendMessage = useCallback((conversationId, body) => {
    const trimmed = body.trim()

    if (!trimmed) return

    const userMsg = /** @type {ChatMessage} */ ({
      id: createId('msg'),
      conversationId,
      role: 'user',
      content: trimmed,
      createdAt: new Date().toISOString(),
    })

    dispatch({
      type: 'UPSERT_MESSAGES',
      conversationId,
      messages: [...(stateRef.current.messagesByConversationId[conversationId] ?? []), userMsg],
    })
    dispatch({ type: 'BUMP_CONVERSATION', conversationId })

    const meta = stateRef.current.conversations.find((c) => c.id === conversationId)

    if (meta?.title === 'New chat')
      dispatch({
        type: 'AUTO_TITLE',
        conversationId,
        title: nextTitleFromFirstMessage(trimmed),
      })

    dispatch({ type: 'SET_TYPING', conversationId, on: true })

    const delay = 700 + Math.random() * 600

    window.setTimeout(() => {
      const trimmedPreview =
        trimmed.length > 100 ? `${trimmed.slice(0, 97)}…` : trimmed

      const replyLines = [
        `# Summary — ${trimmedPreview}`,
        '',
        'Here’s a compact frame you can ship before wiring a backend.',
        '',
        '| Phase | Aim |',
        '| --- | --- |',
        '| Scope | Freeze one measurable milestone |',
        '| Build | Prefer smallest reversible change |',
        '| Review | Tie to tests / observability |',
        '',
        '```ts',
        "async function captureIntent(prompt: string) {",
        "  console.info('[FoldMind] intent', prompt);",
        '  return Response.json({',
        '    echoes: prompt.length,',
        "    suggestedNextPrompts: ['Add constraints', 'Pick stack', 'Add metrics'],",
        '  });',
        '}',
        '```',
        '',
        'Need stack + constraints — I’ll compress this into a playbook.',
      ]

      const assistantMsg = /** @type {ChatMessage} */ ({
        id: createId('msg'),
        conversationId,
        role: 'assistant',
        content: replyLines.join('\n'),
        createdAt: new Date().toISOString(),
      })

      const latestMsgs =
        stateRef.current.messagesByConversationId[conversationId] ?? []

      dispatch({
        type: 'UPSERT_MESSAGES',
        conversationId,
        messages: [...latestMsgs, assistantMsg],
      })
      dispatch({ type: 'BUMP_CONVERSATION', conversationId })
      dispatch({ type: 'SET_TYPING', conversationId, on: false })
    }, delay)
  }, [])

  const setTheme = useCallback((theme) => {
    dispatch({ type: 'SET_THEME', theme })
  }, [])

  const setSidebarCollapsed = useCallback((collapsed) => {
    dispatch({ type: 'SET_SIDEBAR_COLLAPSED', collapsed })
  }, [])

  const setMobileSidebarOpen = useCallback((open) => {
    dispatch({ type: 'SET_MOBILE_SIDEBAR_OPEN', open })
  }, [])

  const updateUserProfile = useCallback((patch) => {
    dispatch({ type: 'PATCH_USER', patch })
  }, [])

  const setCollapsedForMessage = useCallback((messageId, collapsed) => {
    dispatch({
      type: 'SET_MESSAGE_COLLAPSED',
      messageId,
      collapsed,
    })
  }, [])

  const api = useMemo(
    () => ({
      dispatch,
      createConversation,
      deleteConversation,
      renameConversation,
      togglePinned,
      toggleFavorite,
      sendMessage,
      setTheme,
      setSidebarCollapsed,
      setMobileSidebarOpen,
      updateUserProfile,
      setCollapsedForMessage,
    }),
    [
      createConversation,
      deleteConversation,
      renameConversation,
      sendMessage,
      setCollapsedForMessage,
      setMobileSidebarOpen,
      setSidebarCollapsed,
      setTheme,
      toggleFavorite,
      togglePinned,
      updateUserProfile,
    ],
  )

  const value = useMemo(() => [state, api], [api, state])

  return (
    <AppStateContext.Provider value={value}>{children}</AppStateContext.Provider>
  )
}

export function useAppState() {
  const ctx = useContext(AppStateContext)

  if (!ctx) throw new Error('useAppState must live under AppProvider')

  return ctx
}
