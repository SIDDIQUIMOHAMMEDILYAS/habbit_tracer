import React, { useEffect } from "react"
import { useCountdown } from "../hooks/useCountdown"
import type { Habit } from "../lib/db"

type Props = {
  habit: Habit
  checked: (habitId: number, date: string) => boolean
  onToggle: (habitId: number, date: string) => void
  onDelete: (habitId: number) => void
}

export default function HabitCard({ habit, checked, onToggle, onDelete }: Props) {
  const today = new Date().toISOString().slice(0, 10)

  // ✅ useCountdown hook inside component

function buildTodayDateTime(reminderTime: string) {
  const today = new Date().toISOString().slice(0, 10) // e.g. "2025-08-27"
  return `${today}T${reminderTime}:00` // "2025-08-27T18:00:00"
}


const { timeLeft, secondsLeft } = habit.reminderTime
  ? useCountdown(buildTodayDateTime(habit.reminderTime))
  : { timeLeft: null, secondsLeft: null }

  // 🔔 Play sound when less than 1 minute remains
  useEffect(() => {
    if (secondsLeft !== null && secondsLeft <= 60 && secondsLeft > 0) {
      const audio = new Audio("/mixkit-slot-machine-payout-alarm-1996.wav")
      audio.play().catch(err => console.log("Autoplay blocked:", err))
    }
  }, [secondsLeft])

  return (
    <div className="bg-slate-900 rounded-2xl p-4 shadow hover:shadow-lg transition">
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-2">
          <div
            className="w-3 h-3 rounded-full"
            style={{ background: habit.color }}
          />
          <h3 className="font-semibold">{habit.name}</h3>
        </div>
        <button
          onClick={() => onDelete(habit.id!)}
          className="text-sm opacity-70 hover:opacity-100"
        >
          Delete
        </button>
      </div>

      <div className="flex items-center gap-3">
        <button
          onClick={() => onToggle(habit.id!, today)}
          className={
            "px-3 py-2 rounded-xl border transition " +
            (checked(habit.id!, today)
              ? "bg-emerald-600 border-emerald-500"
              : "bg-slate-800 border-slate-700 hover:bg-slate-700")
          }
        >
          {checked(habit.id!, today) ? "Checked" : "Check-in Today"}
        </button>

        {/* ⏳ show countdown if available */}
        {timeLeft && (
          <span className="text-xs opacity-75">
            ⏳ {timeLeft}
          </span>
        )}
      </div>
    </div>
  )
}
