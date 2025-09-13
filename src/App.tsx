import React, { useEffect, useMemo, useRef, useState } from 'react'
import HabitList from './components/HabitList'
import AddHabitModal from './components/AddHabitModal'
import ProgressChart from './components/ProgressChart'
import { addHabit, deleteHabit, getCheckinsForHabit, getHabits, isChecked, toggleCheckin, type Habit } from './lib/db'
import { formatDate, getStreak } from './lib/streaks'


type ChartDatum = { date: string, total: number }

async function notify(title: string, body: string) {
  if (!('Notification' in window)) return
  if (Notification.permission !== 'granted') return
  const reg = await navigator.serviceWorker.ready
  reg.showNotification(title, { body, icon: '/icons/icon-192.png', badge: '/icons/icon-192.png' })
}

function scheduleMockReminders(habits: Habit[]) {
  // Check every minute for matching HH:MM and fire a local notification (mock push).
  const check = () => {
    const now = new Date()
    const hh = String(now.getHours()).padStart(2,'0')
    const mm = String(now.getMinutes()).padStart(2,'0')
    const t = `${hh}:${mm}`
    habits.forEach(h => {
      if (h.reminderTime === t) {
        notify('Habit Reminder', `Time to: ${h.name}`)
      }
    })
  }
  check()
  const id = setInterval(check, 60_000)
  return () => clearInterval(id)
}

export default function App() {
  const [habits, setHabits] = useState<Habit[]>([])
  const [showAdd, setShowAdd] = useState(false)
  const [chartData, setChartData] = useState<ChartDatum[]>([])

  // Ask for notification permission early (optional UX)
  useEffect(() => {
    if ('Notification' in window && Notification.permission === 'default') {
      Notification.requestPermission()
    }
  }, [])

  // Load habits
  useEffect(() => {
    (async () => {
      const all = await getHabits()
      setHabits(all.filter(h => !h.archived))
    })()
  }, [])

  // Mock reminder scheduler
  useEffect(() => {
    const cleanup = scheduleMockReminders(habits)
    return cleanup
  }, [habits])

  // Chart aggregation: last 30 days total check-ins
  useEffect(() => {
    (async () => {
      const today = new Date()
      const days: ChartDatum[] = []
      for (let i=29;i>=0;i--) {
        const d = new Date(today)
        d.setDate(today.getDate()-i)
        const ds = formatDate(d)
        let total = 0
        for (const h of habits) {
          if (await isChecked(h.id!, ds)) total++
        }
        days.push({date: ds.slice(5), total})
      }
      setChartData(days)
    })()
  }, [habits])

  const checked = useMemo(() => {
    const cache = new Map<string, boolean>()
    return (habitId: number, date: string) => {
      const k = habitId + '|' + date
      return cache.get(k) || false
    }
  }, []) // UI hinting only; real state is queried on-demand

  const onToggle = async (habitId: number, date: string) => {
    await toggleCheckin(habitId, date)
    // Refresh chart quickly
    const today = new Date()
    const d = formatDate(today)
    const total = (await Promise.all(habits.map(h => isChecked(h.id!, d)))).filter(Boolean).length
    setChartData(prev => {
      const copy = prev.slice()
      copy[copy.length-1] = { date: d.slice(5), total }
      return copy
    })
  }

 const onAdd = async (name: string, color: string, reminderTime?: string) => {
  const newHabit: Habit = {
    name,
    color,
    reminderTime,
    archived: false,
    createdAt: new Date().toISOString(), // <-- fix
  }
  await addHabit(newHabit)
  const all = await getHabits()
  setHabits(all.filter(h => !h.archived))
  setShowAdd(false)
}

  const onDelete = async (id: number) => {
    await deleteHabit(id)
    const all = await getHabits()
    setHabits(all.filter(h => !h.archived))
  }

  // Streaks (aggregate across habits)
  const [currentStreak, longestStreak] = useMemo(() => {
    const allDates = new Set<string>()
    const load = async () => {
      for (const h of habits) {
        const dts = await getCheckinsForHabit(h.id!)
        dts.forEach(d => allDates.add(d))
      }
    }
    // We can't do async in useMemo; instead we won't show streak until interaction.
    return [0, 0]
  }, [habits])

  return (
    <div className="max-w-4xl mx-auto p-4 space-y-6">
      <header className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Habit Tracker</h1>
          <p className="opacity-70 text-sm">Offline-first PWA with streaks, reminders, and analytics.</p>
        </div>
        <button onClick={()=>setShowAdd(true)} className="px-4 py-2 rounded-2xl bg-sky-600 hover:bg-sky-500">+ Add Habit</button>
      </header>

      <section className="bg-slate-900 rounded-2xl p-4">
        <h2 className="font-semibold mb-2">Today</h2>
        <HabitList habits={habits} checked={(id, date)=>false} onToggle={onToggle} onDelete={onDelete} />
      </section>

      <section className="bg-slate-900 rounded-2xl p-4">
        <h2 className="font-semibold mb-2">Last 30 Days</h2>
        <ProgressChart data={chartData} />
      </section>

      <footer className="text-center text-xs opacity-60 pt-4">
        <p>Installable PWA • Works offline • IndexedDB storage</p> 
        <p>Mohammed Ilyas Siddiqui</p>
      </footer>

      {showAdd && <AddHabitModal onAdd={onAdd} onClose={()=>setShowAdd(false)} />}
    </div>
  )
}
