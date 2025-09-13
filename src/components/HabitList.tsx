import React from 'react'
import type { Habit } from '../lib/db'
import HabitCard from './HabitCard'


type Props = {
  habits: Habit[]
  checked: (habitId: number, date: string) => boolean
  onToggle: (habitId: number, date: string) => void
  onDelete: (habitId: number) => void
}

export default function HabitList({ habits, checked, onToggle, onDelete }: Props) {
  return (
    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
      {habits.length === 0 && (
        <p className="text-center text-slate-400">No habits yet. Add one!</p>
      )}
      {habits.map(habit => (
        <HabitCard
          key={habit.id}
          habit={habit}
          checked={checked}
          onToggle={onToggle}
          onDelete={onDelete}
        />
      ))}
    </div>
  )
}
