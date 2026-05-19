/** Group conversation updatedAt timestamps into buckets. */
export function getConversationBuckets() {
  const now = Date.now()

  function startOfLocalDay(ms) {
    const d = new Date(ms)
    d.setHours(0, 0, 0, 0)
    return d.getTime()
  }

  const todayStart = startOfLocalDay(now)
  const yesterdayStart = todayStart - 86400000
  const sevenDaysAgoStart = todayStart - 86400000 * 7

  /**
   * @param {number} ms
   * @returns {'Today'|'Yesterday'|'Previous 7 Days'|'Older'}
   */
  function bucketFor(ms) {
    const ts = typeof ms === 'string' ? new Date(ms).getTime() : ms
    const dayStart = startOfLocalDay(ts)
    if (dayStart >= todayStart) return 'Today'
    if (dayStart === yesterdayStart) return 'Yesterday'
    if (dayStart >= sevenDaysAgoStart) return 'Previous 7 Days'
    return 'Older'
  }

  return bucketFor
}

const ORDER = ['Today', 'Yesterday', 'Previous 7 Days', 'Older']

export function sortBucketKeys(keys) {
  return [...keys].sort((a, b) => ORDER.indexOf(a) - ORDER.indexOf(b))
}
