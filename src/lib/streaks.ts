export function formatDate(d: Date): string {
  const y = d.getFullYear()
  const m = String(d.getMonth()+1).padStart(2, '0')
  const day = String(d.getDate()).padStart(2, '0')
  return `${y}-${m}-${day}`
}

export function getStreak(dates: string[]): {current: number, longest: number} {
  if (!dates.length) return {current: 0, longest: 0}
  const set = new Set(dates)
  const today = new Date()
  let cur = 0
  let longest = 0

  // Current streak: count back from today
  let cursor = new Date(today)
  while (set.has(formatDate(cursor))) {
    cur++
    cursor.setDate(cursor.getDate()-1)
  }

  // Longest streak: scan all dates
  const sorted = [...set].sort()
  const toDate = (s: string) => new Date(s + 'T00:00:00')
  let run = 1
  for (let i=1;i<sorted.length;i++) {
    const prev = toDate(sorted[i-1])
    const curr = toDate(sorted[i])
    const diff = (curr.getTime() - prev.getTime()) / 86400000
    if (diff === 1) {
      run++
    } else {
      longest = Math.max(longest, run)
      run = 1
    }
  }
  longest = Math.max(longest, run)

  return {current: cur, longest}
}
