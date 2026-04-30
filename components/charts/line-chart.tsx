"use client"

import { CartesianGrid, Line, LineChart, ResponsiveContainer, XAxis, YAxis } from "recharts"

export function CashflowLine({ data }: { data: { month: string; value: number }[] }) {
	const fmt = (v: number) => `₺${Math.round(v / 1000)}K`
	return (
		<div className="h-[220px]">
			<ResponsiveContainer width="100%" height="100%">
				<LineChart data={data} margin={{ top: 16, right: 8, left: -8, bottom: 0 }}>
					<CartesianGrid stroke="#EEF2F9" vertical={false} />
					<XAxis
						dataKey="month"
						tickLine={false}
						axisLine={false}
						tick={{ fill: "#94A3B8", fontSize: 11 }}
					/>
					<YAxis
						tick={{ fill: "#94A3B8", fontSize: 11 }}
						tickLine={false}
						axisLine={false}
						tickFormatter={fmt}
						domain={[0, "dataMax + 20000"]}
					/>
					<Line
						type="monotone"
						dataKey="value"
						stroke="#3B82F6"
						strokeWidth={2.5}
						dot={{ r: 4, stroke: "#3B82F6", strokeWidth: 2, fill: "#fff" }}
						activeDot={{ r: 6 }}
					/>
				</LineChart>
			</ResponsiveContainer>
			<div className="mt-1 flex items-center justify-center gap-2 text-[11px] text-slate-500">
				<span className="h-2 w-2 rounded-full bg-blue-500" /> Net Nakit Akışı
			</div>
		</div>
	)
}
