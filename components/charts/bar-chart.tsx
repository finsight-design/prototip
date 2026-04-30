"use client"

import {
	Bar,
	BarChart,
	CartesianGrid,
	LabelList,
	ResponsiveContainer,
	XAxis,
	YAxis,
} from "recharts"

export function PaymentDisciplineBars({ data }: { data: { month: string; ratio: number }[] }) {
	return (
		<div className="h-[220px]">
			<ResponsiveContainer width="100%" height="100%">
				<BarChart data={data} margin={{ top: 22, right: 8, left: -16, bottom: 0 }}>
					<CartesianGrid stroke="#EEF2F9" vertical={false} />
					<XAxis
						dataKey="month"
						tickLine={false}
						axisLine={false}
						tick={{ fill: "#94A3B8", fontSize: 11 }}
					/>
					<YAxis
						domain={[0, 100]}
						ticks={[0, 25, 50, 75, 100]}
						tick={{ fill: "#94A3B8", fontSize: 11 }}
						tickLine={false}
						axisLine={false}
						tickFormatter={(v) => `%${v}`}
					/>
					<Bar dataKey="ratio" radius={[6, 6, 0, 0]} fill="#16A34A" maxBarSize={32}>
						<LabelList
							dataKey="ratio"
							position="top"
							fill="#1B3470"
							fontSize={11}
							fontWeight={700}
							formatter={(v: number) => `${v}%`}
						/>
					</Bar>
				</BarChart>
			</ResponsiveContainer>
			<div className="mt-1 flex items-center justify-center gap-2 text-[11px] text-slate-500">
				<span className="h-2 w-2 rounded-full bg-success" /> Zamanında Ödeme Oranı
			</div>
		</div>
	)
}
