import { forwardRef, useCallback, useEffect, useImperativeHandle, useRef, useState } from 'react'

const MAX_HEIGHT = 420

/** Auto-expanding textarea: Enter submits, Shift+Enter newline */
const MessageInput = forwardRef(function MessageInput({ placeholder, disabled = false, onSubmit }, ref) {
  const areaRef = useRef(null)

  const [value, setValue] = useState('')

  useImperativeHandle(
    ref,
    () => ({
      focusComposer() {
        areaRef.current?.focus({ preventScroll: true })
      },
    }),
    [],
  )

  const resizeArea = useCallback(() => {
    const el = areaRef.current

    if (!el) return

    el.style.height = 'auto'

    const cap = Math.min(Math.round(window.innerHeight * 0.45), MAX_HEIGHT)

    el.style.height = `${Math.min(el.scrollHeight, cap)}px`
  }, [])

  useEffect(() => {
    resizeArea()
  }, [value, resizeArea])

  const send = () => {
    const text = value.trim()

    if (!text || disabled || !onSubmit) return

    onSubmit(text)

    setValue('')

    requestAnimationFrame(() => resizeArea())
  }

  const onKeyDown = (evt) => {
    if (evt.key !== 'Enter' || evt.repeat) return

    if (evt.shiftKey || evt.nativeEvent?.isComposing) return

    evt.preventDefault()

    send()
  }

  const canSend = Boolean(value.trim()) && !disabled

  return (
    <div className="relative isolate">
      <div className="pointer-events-none absolute inset-[2px] rounded-[calc(1.76rem-1px)] bg-gradient-to-r from-teal-200/52 via-transparent to-[#93baff]/50 blur-[64px]" />
      <div className="relative rounded-[1.85rem] border border-[var(--stroke)] bg-[color:color-mix(in_oklab,var(--surface-glass)_88%,transparent)] px-8 pb-36 pt-8 shadow-inner shadow-black/45 backdrop-blur-2xl">
        <textarea
          ref={areaRef}
          aria-label="Message composer"
          className='min-h-[152px] w-full resize-none bg-transparent pb-2 pr-[150px] text-[16.5px] leading-[1.78] [-ms-overflow-style:_none] [scrollbar-width:none] outline-none placeholder:text-[color:color-mix(in_oklab,var(--muted)_93%,transparent)]'
          spellCheck={true}
          maxLength={20000}
          value={value}
          disabled={disabled}
          placeholder={
            placeholder ??
            'Brief the problem, telemetry, timelines, repos — FoldMind aligns to your stack.'
          }
          onChange={(evt) => setValue(evt.target.value)}
          onKeyDown={onKeyDown}
        />
        <p className='pointer-events-none select-none pb-4 text-[12px] font-semibold uppercase tracking-[0.2em] text-[color:color-mix(in_oklab,var(--muted)_92%,transparent)]'>
          Shift + Enter newline · Enter sends
        </p>

        <div className="absolute bottom-6 right-8">
          <button
            type="button"
            aria-label={canSend ? `Send (${value.trim().length} chars)` : 'Composer empty'}
            disabled={!canSend}
            onClick={(evt) => {
              evt.preventDefault()

              send()
            }}
            className="inline-flex h-[56px] min-w-[150px] items-center justify-center rounded-[1.425rem] border border-teal-200/[0.73] bg-teal-200/[0.15] px-9 text-[15px] font-semibold tracking-[0.02em] shadow-[var(--shadow-lg)] backdrop-blur transition-[transform,color,opacity] hover:-translate-y-px hover:border-teal-200 hover:bg-teal-200/[0.22] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-teal-200 disabled:cursor-not-allowed disabled:opacity-43"
          >
            {disabled ? 'Streaming…' : 'Send'}
          </button>
        </div>
      </div>
    </div>
  )
})

export default MessageInput
