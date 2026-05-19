import { IconSpark } from './Icons.jsx'

export default function EmptyState({ composerRef }) {
  return (
    <div className="mx-auto flex w-full max-w-[860px] flex-col items-center justify-center px-8 py-28 text-center">
      <span className="mb-14 inline-flex h-[84px] w-[84px] items-center justify-center rounded-[1.875rem] border border-teal-200/[0.5] bg-gradient-to-br from-teal-200/90 via-transparent to-[#9bbaff]/70 text-[color:#050914] shadow-[var(--shadow-lg)] backdrop-blur">
        <IconSpark aria-hidden className="h-[38px] w-[38px] text-[currentColor]" />
      </span>

      <h1 className="mb-12 text-[34px] font-semibold tracking-[-0.05em] sm:text-[40px]">
        <span className="block text-[color:color-mix(in_oklab,var(--text)_93%,transparent)]">
          FoldMind awaits your briefing
        </span>
        <span className="text-gradient-mind mt-4 block pb-px text-[19px] font-medium tracking-normal sm:text-[21px]">
          Architecture, reviews, infra, data — distill signal from noise fast.
        </span>
      </h1>

      <dl className="grid w-full max-w-xl gap-[18px] text-left">
        <div className="flex gap-[18px] rounded-[22px] border border-[var(--stroke)] bg-[var(--surface-glass)] px-[22px] py-[21px] shadow-[var(--shadow-lg)] backdrop-blur-xl transition-transform hover:-translate-y-px">
          <dt className="shrink-0 text-[12px] font-black uppercase tracking-[0.42em] text-[color:color-mix(in_oklab,var(--muted)_93%,transparent)]">
            Step 1
          </dt>

          <dd className='text-[15px] leading-[1.73] text-[color:color-mix(in_oklab,var(--text)_92%,transparent)]'>
            Drop context: stack constraints, SLA, KPIs — no credentials required in this preview.
          </dd>
        </div>

        <div className="flex gap-[18px] rounded-[22px] border border-[var(--stroke)] bg-[color:color-mix(in_oklab,var(--surface-glass)_95%,transparent)] px-[22px] py-[21px] shadow-[var(--shadow-lg)] backdrop-blur-xl transition-transform hover:-translate-y-px">
          <dt className="shrink-0 text-[12px] font-black uppercase tracking-[0.42em] text-[color:color-mix(in_oklab,var(--muted)_93%,transparent)]">
            Step 2
          </dt>

          <dd className='text-[15px] leading-[1.73] text-[color:color-mix(in_oklab,var(--text)_92%,transparent)]'>
            Responses fold like deploy notes — skim titles, drill into code & tables instantly.
          </dd>
        </div>
      </dl>

      <button
        type="button"

        aria-label="Scroll to composer focus"
        onClick={() =>
          composerRef.current?.focusComposer()

        }


        className="mt-[42px] text-[13.5px] font-semibold text-[color:color-mix(in_oklab,var(--muted)_93%,transparent)] underline-offset-[11px] transition-colors hover:text-[color:var(--accent-from)] hover:underline"
      >
        Click to focus the composer underneath
      </button>
    </div>
  )
}
