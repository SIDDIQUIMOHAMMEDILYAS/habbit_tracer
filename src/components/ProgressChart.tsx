import React, { useState } from 'react'
import {
  LineChart, Line,
  BarChart, Bar,
  XAxis, YAxis,
  Tooltip, ResponsiveContainer,
  CartesianGrid
} from 'recharts'

type Props = {
  data: { date: string; total: number }[]
}

export default function ProgressChart({ data }: Props) {
  const [chartType, setChartType] = useState<"line" | "bar">("line")

  return (
    <div className="bg-slate-900 rounded-2xl p-6 shadow-lg w-full">
      <div className="flex justify-between items-center mb-4">
        <h2 className="font-semibold text-lg text-slate-100">📊 Progress Overview</h2>
        <div className="flex gap-2">
          <button
            className={`px-3 py-1 rounded-lg text-sm ${
              chartType === "line"
                ? "bg-emerald-600 text-white"
                : "bg-slate-700 text-slate-300"
            }`}
            onClick={() => setChartType("line")}
          >
            Line
          </button>
          <button
            className={`px-3 py-1 rounded-lg text-sm ${
              chartType === "bar"
                ? "bg-emerald-600 text-white"
                : "bg-slate-700 text-slate-300"
            }`}
            onClick={() => setChartType("bar")}
          >
            Bar
          </button>
        </div>
      </div>

      <div className="w-full h-64">
        <ResponsiveContainer width="100%" height="100%">
          {chartType === "line" ? (
            <LineChart data={data}>
              <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
              <XAxis dataKey="date" stroke="#94a3b8" />
              <YAxis allowDecimals={false} stroke="#94a3b8" />
              <Tooltip contentStyle={{ background: "#1e293b", border: "none" }} />
              <Line
                type="monotone"
                dataKey="total"
                stroke="#10b981"
                strokeWidth={3}
                dot={{ r: 5, fill: "#10b981" }}
              />
            </LineChart>
          ) : (
            <BarChart data={data}>
              <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
              <XAxis dataKey="date" stroke="#94a3b8" />
              <YAxis allowDecimals={false} stroke="#94a3b8" />
              <Tooltip contentStyle={{ background: "#1e293b", border: "none" }} />
              <Bar
                dataKey="total"
                fill="#10b981"
                radius={[6, 6, 0, 0]}
              />
            </BarChart>
          )}
        </ResponsiveContainer>
      </div>
    </div>
  )
}
