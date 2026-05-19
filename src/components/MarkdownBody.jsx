import { useMemo, useState } from 'react'
import Markdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter'
import ghcolors from 'react-syntax-highlighter/dist/esm/styles/prism/ghcolors.js'
import okaidia from 'react-syntax-highlighter/dist/esm/styles/prism/okaidia.js'
import { IconCheck, IconCopy } from './Icons.jsx'

const proseBase =
  'max-w-none [&>*:first-child]:mt-0 [&_blockquote]:rounded-xl [&_blockquote]:border [&_blockquote]:border-[var(--stroke)] [&_blockquote]:border-l-4 [&_blockquote]:border-l-teal-300/80 [&_blockquote]:bg-white/5 [&_blockquote]:py-3 [&_blockquote]:pl-6 [&_blockquote]:italic [&_h1]:text-[22px] [&_h1]:tracking-tight [&_h2]:mt-8 [&_h2]:scroll-mt-28 [&_h2]:text-[18px] [&_li]:leading-relaxed [&_p]:leading-relaxed [&_table]:relative [&_thead]:sticky [&_thead]:bg-white/[0.04] [&_th,&_td]:whitespace-normal [&_ul,&_ol]:my-4 [&_ul,&_ol]:pl-8 [&_a]:underline [&_a]:underline-offset-[3px] [&_hr]:mx-0 [&_hr]:opacity-85'

/** @returns {string} */
function fencedLanguage(className = '') {
  const m = /language-(\w+)/.exec(className ?? '')

  return m?.[1] ?? 'text'
}

function InlineCode(props) {
  const { children, className } = props

  return (
    <code
      {...props}
      className={`rounded-[6px] border border-[var(--stroke)] bg-black/35 px-[5px] py-[1px] font-[family-name:'JetBrains_Mono'] text-[13px] text-[color:color-mix(in_oklab,var(--text)_93%,transparent)] dark:bg-white/[0.14] ${className ?? ''}`}
    >
      {children}
    </code>
  )
}

/** @typedef {{ theme: string, language: string, raw: string }} CodeBlockProps */

function CodeBlock({ theme, language, raw }) {
  const [copied, setCopied] = useState(false)

  const palette = theme === 'light' ? ghcolors : okaidia

  async function copy() {
    try {
      await navigator.clipboard.writeText(raw)

      setCopied(true)

      window.setTimeout(() => setCopied(false), 1450)
    } catch {
      /* ignore */
    }
  }

  return (
    <div className="group/code relative mb-8 mt-8 overflow-hidden rounded-[14px] border border-[var(--stroke)] bg-black/[0.28] px-px shadow-inner shadow-black/50 backdrop-blur dark:bg-black/45">
      <div className="absolute right-2 top-2 z-10">
        <button
          type="button"
          onClick={copy}
          className="inline-flex items-center gap-1.5 rounded-xl border border-white/13 bg-black/62 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-white/74 shadow-black/65 transition-colors hover:bg-black/74 focus-visible:outline focus-visible:outline-2 focus-visible:outline-teal-200/85 max-lg:backdrop-blur-sm lg:opacity-0 lg:shadow-lg lg:transition-opacity lg:group-hover/code:opacity-100"
          aria-live="polite"
        >
          {copied ? (
            <>
              <IconCheck className="size-[14px] text-teal-200" />

              Done
            </>
          ) : (
            <>
              <IconCopy className="size-[14px]" />
              Copy
            </>
          )}
        </button>
      </div>
      <SyntaxHighlighter
        showLineNumbers={raw.split('\n').length > 14}
        lineNumberContainerStyle={{
          opacity: 0.4,
          minWidth: '2.85rem',
        }}
        customStyle={{
          margin: 0,
          fontSize: '13.75px',
          lineHeight: 1.6,
          borderRadius: '12px',
          paddingRight: '1rem',
          paddingBottom: '1.25rem',
          paddingLeft: '1rem',
          paddingTop: '2.75rem',
          backgroundColor: theme === 'light' ? '#f8fafc' : 'transparent',
        }}
        codeTagProps={{
          className: "font-[family-name:'JetBrains_Mono']",
        }}
        language={language}
        style={palette}
      >
        {raw}
      </SyntaxHighlighter>
    </div>
  )
}

/** Markdown renderer tuned for SaaS-ish assistant answers. */

export default function MarkdownBody({ markdown, theme }) {
  const markdownComponents = useMemo(
    () => ({
      code({ inline, className, children }) {
        if (inline) {
          const text = typeof children === 'string' ? children : String(children ?? '')

          return <InlineCode>{text}</InlineCode>
        }

        const lang = fencedLanguage(className)
        /** @type {string} raw */
        const raw = String(children ?? '').replace(/\n$/, '')

        return <CodeBlock theme={theme} language={lang} raw={raw} />
      },

      h1(props) {
        return (
          <h1 {...props} className="pb-5 text-[24px] font-semibold tracking-tight text-[var(--text)] md:text-[27px]" />
        )
      },

      h3(props) {
        return (
          <h3
            {...props}
            className="mt-7 text-[16px] font-semibold tracking-tight text-[color:color-mix(in_oklab,var(--text)_93%,transparent)] md:text-[17px]"
          />
        )
      },

      thead(props) {
        return <thead {...props} className="text-[11px] uppercase tracking-[0.18em] text-[color:color-mix(in_oklab,var(--muted)_90%,transparent)]" />
      },

      table(props) {
        return (
          <div className="scrollbar-thin my-8 overflow-auto rounded-xl border border-[var(--stroke)] px-px">
            <table {...props} className="w-full border-collapse overflow-hidden rounded-xl text-[14px]" />
          </div>
        )
      },
    }),

    [theme],

  )

  return (
    <article className={proseBase}>
      <Markdown remarkPlugins={[remarkGfm]} components={markdownComponents}>
        {markdown}
      </Markdown>
    </article>
  )
}
