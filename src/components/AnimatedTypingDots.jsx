/** Three-dot typing indicator tuned for FoldMind palettes. */

export default function AnimatedTypingDots() {
  const delays = ['0ms', '130ms', '260ms']
  const durations = ['1100ms', '1250ms', '1400ms']

  return (
    <div
      role="status"
      aria-live="polite"
      aria-label="Assistant is thinking"
      className="inline-flex items-center gap-1.5"
    >
      {delays.map((delayMs, phase) => (
        <span
          key={`typing-dot-${phase}`}
          className="fm-typing-dot inline-block size-2 rounded-full bg-[linear-gradient(120deg,#6ee9d9,#93b4ff)] shadow-[0_0_26px_-4px_rgba(125,212,252,0.8)] transition-[filter]"
          style={{
            animationDelay: delayMs,

            animationDuration: durations[phase],
          }}

        />

      ))}
    </div>

  )

}
