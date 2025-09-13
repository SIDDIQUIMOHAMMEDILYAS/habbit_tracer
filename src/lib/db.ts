// src/lib/db.ts
import { openDB } from 'idb'

export interface Habit {
  id?: number
  name: string
  color: string
  archived?: boolean
  reminderTime?: string
  createdAt?: string   // <-- optional instead of required
}

export interface Checkin {
  habitId: number
  date: string // YYYY-MM-DD
}

const dbPromise = openDB('habit-tracker', 1, {
  upgrade(db) {
    if (!db.objectStoreNames.contains('habits')) {
      const habitStore = db.createObjectStore('habits', {
        keyPath: 'id',
        autoIncrement: true,
      })
      habitStore.createIndex('by_name', 'name')
    }
    if (!db.objectStoreNames.contains('checkins')) {
      const checkinStore = db.createObjectStore('checkins', {
        keyPath: ['habitId', 'date'],
      })
      checkinStore.createIndex('by_habit', 'habitId')
    }
  },
})

// ---------- HABITS ----------
export async function addHabit(habit: Habit) {
  const db = await dbPromise
  await db.add('habits', habit)
}

export async function getAllHabits(): Promise<Habit[]> {
  const db = await dbPromise
  return db.getAll('habits')
}

// alias for clarity (since you used getHabits in App.tsx)
export async function getHabits(): Promise<Habit[]> {
  return getAllHabits()
}

export async function deleteHabit(id: number) {
  const db = await dbPromise
  await db.delete('habits', id)
}

// ---------- CHECKINS ----------
export async function toggleCheckin(habitId: number, date: string) {
  const db = await dbPromise
  const key = [habitId, date]
  const existing = await db.get('checkins', key)
  if (existing) {
    await db.delete('checkins', key)
  } else {
    await db.put('checkins', { habitId, date })
  }
}

export async function isChecked(habitId: number, date: string): Promise<boolean> {
  const db = await dbPromise
  return !!(await db.get('checkins', [habitId, date]))
}

export async function getCheckinsForHabit(habitId: number): Promise<string[]> {
  const db = await dbPromise
  const all = await db.getAllFromIndex('checkins', 'by_habit', habitId)
  return all.map(c => c.date)
}
