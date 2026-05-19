/** @returns {string} */
export function createId(prefix = '') {
  const rnd =
    typeof crypto !== 'undefined' && crypto.randomUUID
      ? crypto.randomUUID().slice(0, 8)
      : `${Date.now()}-${Math.random().toString(16).slice(2)}`
  return `${prefix}${prefix ? '-' : ''}${rnd}`
}
