// src/components/HabitStats.tsx
import { useEffect, useState } from "react"
import { getAllHabits } from "../lib/db"

export default function HabitStats() {
  const [count, setCount] = useState(0)

  useEffect(() => {
    getAllHabits().then((habits) => setCount(habits.length))
  }, [])

  return (
    <div className="p-4 bg-blue-100 rounded-2xl shadow-md">
      <h2 className="text-xl font-bold">📊 Habit Stats</h2>
      <p className="mt-2">You are tracking <b>{count}</b> habits</p>
    </div>
  )
}

