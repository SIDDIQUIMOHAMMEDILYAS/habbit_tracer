import { useEffect, useState } from "react"

export function useCountdown(reminderTime: string | Date) {
  const target = new Date(reminderTime).getTime() // ✅ ensure valid Date
  const [secondsLeft, setSecondsLeft] = useState<number | null>(null)

  useEffect(() => {
    if (!target || isNaN(target)) return

    const update = () => {
      const now = Date.now()
      const diff = Math.max(0, Math.floor((target - now) / 1000)) // in seconds
      setSecondsLeft(diff)
    }

    update() // run immediately
    const interval = setInterval(update, 1000)
    return () => clearInterval(interval)
  }, [target])

  let timeLeft: string | null = null
  if (secondsLeft !== null) {
    const minutes = Math.floor(secondsLeft / 60)
    const seconds = secondsLeft % 60
    timeLeft = `${minutes}m ${seconds}s`
  }

  return { timeLeft, secondsLeft }
}
