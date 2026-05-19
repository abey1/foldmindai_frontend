import CollapsibleResponse from './CollapsibleResponse.jsx'
import MarkdownBody from './MarkdownBody.jsx'

export default function MessageBubble({ message, preferenceTheme }) {
  const isAssistant = message.role === 'assistant'

  if (isAssistant) {
    return (
      <article className="mb-14 flex-none py-px">
        <div className="flex gap-5">
          <div className="mt-px hidden shrink-0 sm:block">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-[var(--stroke)] bg-gradient-to-br from-teal-200/95 via-teal-200/85 to-[#94aefd] text-[#05080d] shadow-lg shadow-teal-500/20">
              FM
            </div>
          </div>
          <CollapsibleResponse markdown={message.content} messageId={message.id}>
            <MarkdownBody markdown={message.content} theme={preferenceTheme} />
          </CollapsibleResponse>
        </div>
      </article>
    )
  }

  return (
    <article className="mb-8 flex-none">
      <div className="ml-auto flex max-w-[calc(90%)] gap-5 sm:max-w-[min(740px,_90%)]">
        <div className="grow rounded-[20px] border border-teal-200/48 bg-teal-200/[0.12] px-[18px] py-[17px] text-[14.5px] leading-relaxed text-[color:color-mix(in_oklab,var(--text)_95%,transparent)] shadow-[var(--shadow-lg)] backdrop-blur-md dark:bg-teal-200/[0.08] md:text-[15px]">
          <span className="whitespace-pre-wrap break-words font-[inherit]">{message.content}</span>
        </div>
      </div>
    </article>
  )
}
