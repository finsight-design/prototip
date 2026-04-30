"use client"

import { Cell, Pie, PieChart, ResponsiveContainer } from "recharts"
import { tlShort } from "@/lib/formatters"

export function IncomeExpenseDonut({
	income,
	expense,
	balancePct,
}: {
	income: number
	expense: number
	balancePct: number
}) {
	const data = [
		{ name: "Gelir", value: income, color: "#16A34A" },
		{ name: "Gider", value: expense, color: "#F26B1A" },
	]
	return (
		<div className="grid grid-cols-[170px_1fr] items-center gap-6">
			<div className="relative h-[170px]">
				<ResponsiveContainer width="100%" height="100%">
					<PieChart>
						<Pie
							data={data}
							dataKey="value"
							innerRadius={58}
							outerRadius={80}
							startAngle={90}
							endAngle={-270}
							paddingAngle={2}
							stroke="none"
						>
							{data.map((d, i) => (
								<Cell key={i} fill={d.color} />
							))}
						</Pie>
					</PieChart>
				</ResponsiveContainer>
				<div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
					<span className="text-[20px] font-extrabold text-success leading-none">
						+{balancePct}%
					</span>
					<span className="text-[10px] text-slate-500 mt-1">Pozitif Denge</span>
				</div>
			</div>

			<div className="space-y-3">
				<Legend color="#16A34A" label="Toplam Gelir" value={tlShort(income).replace("₺", "₺")} />
				<Legend color="#F26B1A" label="Toplam Gider" value={tlShort(expense).replace("₺", "₺")} />
			</div>
		</div>
	)
}

function Legend({ color, label, value }: { color: string; label: string; value: string }) {
	return (
		<div className="flex items-center gap-3">
			<span className="h-2.5 w-2.5 rounded-full" style={{ background: color }} />
			<div className="leading-tight">
				<div className="text-[11.5px] text-slate-500">{label}</div>
				<div className="text-[15px] font-bold text-brand-navy">{value}</div>
			</div>
		</div>
	)
}
