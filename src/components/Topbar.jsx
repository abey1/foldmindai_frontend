import { IconMenu, IconPanelLeft } from './Icons.jsx'

export default function Topbar({
  conversationTitle,
  sidebarCollapsed,
  onToggleSidebarCollapsed,
  onOpenMobileSidebar,
}) {
  const trimmed = (conversationTitle ?? '').trim()
  const display = trimmed.length ? trimmed : 'FoldMind AI'

  return (
    <header className="sticky top-0 z-30 flex shrink-0 items-center gap-[14px] border-b border-[var(--stroke)] bg-[color:color-mix(in_oklab,var(--surface-0)_93%,transparent)] px-6 py-[14px] backdrop-blur-2xl md:px-[30px]">
      <button
        type="button"
        aria-label="Open sidebar"
        className="inline-flex rounded-2xl border border-[var(--stroke)] bg-white/[0.05] p-3 text-[color:color-mix(in_oklab,var(--text)_90%,transparent)] lg:hidden"
        onClick={() => onOpenMobileSidebar()}
      >
        <IconMenu className="size-8" />
      </button>

      <button
        type="button"
        aria-label={sidebarCollapsed ? 'Expand sidebar rail' : 'Collapse sidebar'}
        aria-pressed={!sidebarCollapsed}
        className="hidden rounded-[16px] border border-transparent p-[11px] text-[color:color-mix(in_oklab,var(--muted)_90%,transparent)] hover:border-[var(--stroke)] hover:bg-white/[0.05] xl:inline-flex xl:rounded-2xl"
        onClick={() => onToggleSidebarCollapsed()}
      >
        <IconPanelLeft className="size-[30px]" />
      </button>

      <div className="min-w-0 flex-1 lg:mt-px xl:translate-x-[2px]">
        <div className="truncate text-[18px] font-semibold tracking-[-0.03em] text-[color:color-mix(in_oklab,var(--text)_93%,transparent)] xl:text-[20px]">
          {display}
        </div>
        <p className="mt-[3px] truncate text-[12.5px] font-medium uppercase tracking-[0.4em] text-[color:color-mix(in_oklab,var(--muted)_88%,transparent)]">
          FoldMind · assistant preview
        </p>
      </div>
    </header>
  )
}
