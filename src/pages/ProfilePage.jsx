import { Link } from 'react-router-dom'
import { useState } from 'react'
import { useAppState } from '../context/AppContext.jsx'

export default function ProfilePage() {
  const [state, api] = useAppState()

  const [name, setName] = useState(state.user.name ?? '')
  const [email, setEmail] = useState(state.user.email ?? '')
  const [avatar, setAvatar] = useState(state.user.avatar ?? '')

  function save(ev) {
    ev.preventDefault()
    api.updateUserProfile({
      name,
      email,
      avatar: avatar.trim() || undefined,
    })
  }

  return (
    <main className="mx-auto flex min-h-0 w-full max-w-2xl flex-col gap-8 overflow-y-auto px-6 pb-16 pt-8 md:px-10 md:pb-24">
      <header>
        <p className="text-[13px] font-semibold text-[color:color-mix(in_oklab,var(--muted)_93%,transparent)]">
          <Link to="/settings" className="hover:text-teal-200">
            ← Back to settings
          </Link>
        </p>

        <h1 className="mt-8 text-[26px] font-semibold tracking-[-0.04em]">Profile</h1>
        <p className="mt-3 text-[15px] text-[color:color-mix(in_oklab,var(--muted)_93%,transparent)]">
          Mock teammate card — tweaks persist with the rest of the FoldMind playground state.
        </p>
      </header>

      <form onSubmit={save} className="flex flex-col gap-7 rounded-[22px] border border-[var(--stroke)] bg-[var(--surface-glass)] px-6 py-8 shadow-[var(--shadow-lg)] backdrop-blur-xl">
        <label className="flex flex-col gap-2">
          <span className="text-[12px] font-bold uppercase tracking-[0.38em] text-[color:color-mix(in_oklab,var(--muted)_93%,transparent)]">
            Display name
          </span>
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="rounded-2xl border border-[var(--stroke)] bg-white/[0.04] px-4 py-[14px] text-[15px] outline-none focus:border-teal-200/[0.6] focus:ring-2 focus:ring-teal-200/[0.18]"
            autoComplete="name"
          />
        </label>

        <label className="flex flex-col gap-2">
          <span className="text-[12px] font-bold uppercase tracking-[0.38em] text-[color:color-mix(in_oklab,var(--muted)_93%,transparent)]">
            Email
          </span>
          <input
            value={email}
            type="email"
            onChange={(e) => setEmail(e.target.value)}
            className="rounded-2xl border border-[var(--stroke)] bg-white/[0.04] px-4 py-[14px] text-[15px] outline-none focus:border-teal-200/[0.6] focus:ring-2 focus:ring-teal-200/[0.18]"
            autoComplete="email"
          />
        </label>

        <label className="flex flex-col gap-2">
          <span className="text-[12px] font-bold uppercase tracking-[0.38em] text-[color:color-mix(in_oklab,var(--muted)_93%,transparent)]">
            Avatar URL
          </span>
          <input
            value={avatar}
            placeholder="Paste an HTTPS image URL (optional)."
            onChange={(e) => setAvatar(e.target.value)}
            className="rounded-2xl border border-[var(--stroke)] bg-white/[0.04] px-4 py-[14px] text-[15px] outline-none focus:border-teal-200/[0.6] focus:ring-2 focus:ring-teal-200/[0.18]"
            autoComplete="off"
          />
        </label>

        <button
          type="submit"
          className='mt-2 inline-flex w-fit items-center justify-center rounded-[18px] border border-teal-200/[0.72] bg-teal-200/[0.16] px-9 py-[14px] text-[15px] font-semibold transition-transform hover:-translate-y-px'
        >
          Save profile
        </button>
      </form>
    </main>
  )
}
