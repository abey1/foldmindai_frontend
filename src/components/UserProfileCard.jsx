import { Link } from 'react-router-dom'
import { IconGear, IconLogout, IconUser } from './Icons.jsx'

export default function UserProfileCard({ user, onLogout, onNavigate }) {
  const name = user?.name?.trim?.() || 'Signed-in teammate'
  const email = user?.email?.trim?.() || ''

  return (
    <div className="mt-auto border-t border-[var(--stroke)] bg-[color:color-mix(in_oklab,var(--surface-1)_90%,transparent)] p-5 backdrop-blur-xl">
      <div className="flex items-start gap-4 rounded-2xl border border-[var(--stroke)] bg-[var(--surface-glass)] px-4 py-[14px] shadow-[var(--shadow-lg)]">
        <img
          alt=""
          className="mt-[2px] size-14 rounded-full ring-2 ring-teal-200/45"
          referrerPolicy="no-referrer"
          loading="lazy"
          src={
            (user?.avatar ?? '').trim() ||
            'https://api.dicebear.com/7.x/notionists/svg?seed=FMAvatar&color=accent&radius=50'
          }
        />
        <div className="min-w-0 flex-1">
          <div className="truncate text-[15px] font-semibold text-[color:color-mix(in_oklab,var(--text)_93%,transparent)]">{name}</div>
          {email ? (
            <div className="mt-px truncate text-[12.65px] text-[color:color-mix(in_oklab,var(--muted)_92%,transparent)]">{email}</div>
          ) : null}
          <div className="mt-4 flex flex-wrap gap-3">
            <Link
              to="/settings"
              onClick={() => onNavigate?.()}
              className="inline-flex items-center gap-2 rounded-xl border border-[var(--stroke)] bg-white/[0.04] px-3 py-[7px] text-[12px] font-semibold text-[color:color-mix(in_oklab,var(--text)_93%,transparent)] transition-colors hover:bg-white/[0.08]"
            >
              <IconGear className="size-4" />
              Settings
            </Link>

            <Link
              to="/profile"
              onClick={() => onNavigate?.()}
              className="inline-flex items-center gap-2 rounded-xl border border-[var(--stroke)] bg-white/[0.04] px-3 py-[7px] text-[12px] font-semibold text-[color:color-mix(in_oklab,var(--text)_93%,transparent)] transition-colors hover:bg-white/[0.08]"
            >
              <IconUser className="size-4" />
              Profile
            </Link>
            <button
              type="button"
              onClick={onLogout}
              className="inline-flex items-center gap-2 rounded-xl border border-red-400/52 bg-[#f43f5e12] px-[11px] py-2 text-xs font-semibold text-[#fda4af] transition-colors hover:bg-[#f43f5e29]"
              aria-label="Logout mock session"
            >
              <IconLogout className="size-4 shrink-0" />
              Logout
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
