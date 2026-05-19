/**
 * Derive collapsible headline from markdown assistant reply.
 */
export function deriveCollapseTitle(markdown) {
  if (!markdown || typeof markdown !== 'string') return 'Assistant response'

  const lines = markdown.split('\n')
  const headLine =
    lines.find((l) => /^#{1,3}\s+/.test(l.trim())) ??
    lines.find((l) => l.trim().length > 0)

  if (!headLine) return 'Assistant response'

  const trimmed = headLine.replace(/^#{1,3}\s+/, '').trim()
  const plain = trimmed
    .replace(/\*\*(.+?)\*\*/g, '$1')
    .replace(/`(.+?)`/g, '$1')
    .replace(/\[(.+?)\]\([^)]*\)/g, '$1')

  return plain.slice(0, 90) || 'Assistant response'
}
