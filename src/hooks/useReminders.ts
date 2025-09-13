// src/hooks/useReminders.ts
import { notify } from "../lib/notifications"

export function scheduleReminders(habits: any[]) {
  if (!("Notification" in window)) return

  habits.forEach((habit) => {
    if (habit.reminderTime) {
      const now = new Date()
      const reminder = new Date(habit.reminderTime)

      // If reminder time is later today
      if (reminder > now) {
        const timeout = reminder.getTime() - now.getTime()
        setTimeout(() => {
          notify("Habit Reminder", `Time for: ${habit.name}`)
        }, timeout)
      }
    }
  })
}
