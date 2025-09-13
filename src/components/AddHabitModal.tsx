import React, { useState } from 'react'

export default function AddHabitModal({ onAdd, onClose }: { onAdd: (name: string, color: string, reminderTime?: string)=>void, onClose: ()=>void }) {
  const [name, setName] = useState('')
  const [color, setColor] = useState('#22d3ee')
  const [time, setTime] = useState('')

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
      <div className="bg-slate-900 rounded-2xl shadow-xl w-full max-w-md p-6 space-y-4">
        <h2 className="text-xl font-semibold">Add Habit</h2>

        <label className="block text-sm">Name</label>
        <input value={name} onChange={e=>setName(e.target.value)} className="w-full bg-slate-800 rounded-xl p-2 outline-none" placeholder="e.g., Drink Water" />

        <label className="block text-sm">Color</label>
        <input type="color" value={color} onChange={e=>setColor(e.target.value)} className="w-full h-10 bg-slate-800 rounded-xl p-1" />

        <label className="block text-sm">Daily Reminder (optional)</label>
        <input type="time" value={time} onChange={e=>setTime(e.target.value)} className="w-full bg-slate-800 rounded-xl p-2" />

        <div className="flex justify-end gap-2 pt-2">
          <button onClick={onClose} className="px-4 py-2 rounded-xl bg-slate-800">Cancel</button>
          <button
            onClick={()=>{ if(!name.trim()) return; onAdd(name.trim(), color, time || undefined)}}
            className="px-4 py-2 rounded-xl bg-sky-600 hover:bg-sky-500 transition">
            Add
          </button>
        </div>
      </div>
    </div>
  )
}
