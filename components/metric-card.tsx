import { Card } from "@/components/ui/card"
import { cn } from "@/lib/utils"

export function MetricCard({
	label,
	value,
	subtitle,
	icon,
	tone = "neutral",
}: {
	label: string
	value: string
	subtitle?: string
	icon: React.ReactNode
	tone?: "neutral" | "success" | "info" | "violet" | "orange"
}) {
	const tones = {
		neutral: "bg-slate-100 text-slate-500",
		success: "bg-success-soft text-success",
		info: "bg-blue-100 text-blue-500",
		violet: "bg-violet-100 text-violet-500",
		orange: "bg-orange-100 text-brand-orange",
	}
	return (
		<Card className="p-5 flex flex-col">
			<div className="flex items-start justify-between">
				<div className="text-[12.5px] text-slate-500 font-medium">{label}</div>
			</div>
			<div className="mt-3">
				<div className={cn("grid h-11 w-11 place-items-center rounded-2xl", tones[tone])}>
					{icon}
				</div>
			</div>
			<div className="mt-4 text-[34px] font-extrabold text-brand-navy leading-none tracking-tight">
				{value}
			</div>
			{subtitle && <div className="mt-2 text-[11.5px] text-slate-500">{subtitle}</div>}
		</Card>
	)
}
