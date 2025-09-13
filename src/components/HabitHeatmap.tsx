// src/components/HabitHeatmap.tsx
export default function HabitHeatmap() {
  const days = Array.from({ length: 30 }, (_, i) => i + 1)

  return (
    <div className="p-4 bg-green-100 rounded-2xl shadow-md">
      <h2 className="text-xl font-bold mb-2">🔥 30-Day Streak</h2>
      <div className="grid grid-cols-10 gap-2">
        {days.map((day) => (
          <div
            key={day}
            className="w-6 h-6 rounded-md bg-green-300 hover:bg-green-500"
            title={`Day ${day}`}
          />
        ))}
      </div>
    </div>
  )
}
