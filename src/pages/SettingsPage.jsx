import { Link } from 'react-router-dom'
import { useAppState } from '../context/AppContext.jsx'

export default function SettingsPage() {
  const [state, api] = useAppState()
  const dark = state.preferences.theme !== 'light'

  return (
    <main className="mx-auto flex min-h-0 w-full max-w-3xl flex-col gap-10 overflow-y-auto px-6 pb-16 pt-8 md:px-10 md:pb-24">
      <header>
        <h1 className="text-[26px] font-semibold tracking-[-0.04em]">Settings</h1>
        <p className="mt-3 text-[15px] leading-relaxed text-[color:color-mix(in_oklab,var(--muted)_93%,transparent)]">
          Preferences are mocked and stored locally in your browser alongside conversation history.
        </p>

        <p className="mt-8 text-[13px]">
          <Link
            to="/profile"
            className="font-semibold text-teal-200/95 underline underline-offset-[6px] transition-colors hover:text-teal-200"
          >
            Edit profile →
          </Link>
        </p>
      </header>

      <section className="rounded-[22px] border border-[var(--stroke)] bg-[var(--surface-glass)] px-6 py-7 shadow-[var(--shadow-lg)] backdrop-blur-xl">
        <h2 className="text-[12px] font-black uppercase tracking-[0.42em] text-[color:color-mix(in_oklab,var(--muted)_93%,transparent)]">
          Appearance
        </h2>

        <div className="mt-5 flex flex-wrap gap-4">
          <button
            type="button"
            className={`inline-flex rounded-2xl border px-7 py-[11px] text-sm font-semibold transition-colors ${
              dark
                ? 'border-teal-200/[0.72] bg-teal-200/[0.15] text-[color:color-mix(in_oklab,var(--text)_95%,transparent)]'
                : 'border-[var(--stroke)] bg-white/[0.04] hover:bg-white/[0.07]'
            }`}
            onClick={() => api.setTheme('dark')}
          >
            Dark
          </button>

          <button
            type="button"
            className={`inline-flex rounded-2xl border px-7 py-[11px] text-sm font-semibold transition-colors ${
              !dark
                ? 'border-teal-200/[0.72] bg-teal-200/[0.15] text-[color:color-mix(in_oklab,var(--text)_95%,transparent)]'
                : 'border-[var(--stroke)] bg-white/[0.04] hover:bg-white/[0.07]'
            }`}
            onClick={() => api.setTheme('light')}
          >
            Light
          </button>
        </div>

        <p className="mt-5 max-w-xl text-[14px] leading-relaxed text-[color:color-mix(in_oklab,var(--muted)_93%,transparent)]">
          Themes flip the Tailwind dark variant on{' '}
          <code className='rounded px-2 py-[2px] text-[13px] text-[color:color-mix(in_oklab,var(--text)_90%,transparent)] [&]:bg-white/[0.06] [&]:outline [&]:outline-1 [&]:outline-transparent'>
            &lt;html&gt;
          </code>{' '}
          so typography and strokes stay cohesive.
        </p>
      </section>

      <section className="rounded-[22px] border border-[var(--stroke)] bg-[var(--surface-glass)] px-6 py-7 shadow-[var(--shadow-lg)] backdrop-blur-xl">
        <h2 className="text-[12px] font-black uppercase tracking-[0.42em] text-[color:color-mix(in_oklab,var(--muted)_93%,transparent)]">
          Sidebar rail
        </h2>

        <label className="mt-5 flex cursor-pointer items-center gap-[14px] text-[14px] font-medium leading-snug">
          <input
            type="checkbox"
            className="size-6 rounded-xl border-[var(--stroke)] bg-transparent accent-teal-200"
            checked={state.preferences.sidebarCollapsed}
            onChange={(e) => api.setSidebarCollapsed(e.target.checked)}
          />
          <span>Prefer the compact rail on wide screens.</span>
        </label>

        <p className="mt-4 text-[14px] text-[color:color-mix(in_oklab,var(--muted)_93%,transparent)]">
          Shortcut: ⌘ or Ctrl + <kbd className="rounded-md border border-[var(--stroke)] bg-white/[0.05] px-2 py-1 font-mono text-[13px]">[</kbd> when focus is outside inputs.
        </p>
      </section>

      <section className="rounded-[22px] border border-[var(--stroke)] bg-[var(--surface-glass)] px-6 py-7 shadow-[var(--shadow-lg)] backdrop-blur-xl">
        <h2 className="text-[12px] font-black uppercase tracking-[0.42em] text-[color:color-mix(in_oklab,var(--muted)_93%,transparent)]">
          Keyboard shortcuts
        </h2>

        <dl className="mt-6 grid gap-5 md:grid-cols-2">
          <ShortcutRow shortcut="⌘ / Ctrl + N" text="Create a blank chat and jump into it." />
          <ShortcutRow shortcut="⌘ / Ctrl + K" text="Jump to sidebar search." />
          <ShortcutRow shortcut={`⌘ / Ctrl + [`} text="Toggle the collapsible sidebar rail." />
          <ShortcutRow shortcut="Escape" text="Dismiss the mobile overlay menu." />
        </dl>
      </section>
    </main>
  )
}

/** @param {{ shortcut: string, text: string }} props */
function ShortcutRow({ shortcut, text }) {
  return (
    <div className="rounded-xl border border-[var(--stroke)] bg-white/[0.03] px-4 py-4">
      <dt className="text-[13px] font-semibold">{shortcut}</dt>
      <dd className="mt-2 text-[14px] text-[color:color-mix(in_oklab,var(--muted)_93%,transparent)]">{text}</dd>
    </div>
  )
}
