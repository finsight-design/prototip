import { CheckCircle2, ShieldCheck } from "lucide-react"
import type { AnalysisResult } from "@/lib/types"

export function RecommendationCard({ result }: { result: AnalysisResult }) {
	return (
		<div className="rounded-2xl bg-success-soft/40 border border-success/20 p-6 flex gap-5 items-start h-full">
			<div className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-success-soft text-success">
				<ShieldCheck className="h-6 w-6" />
			</div>
			<div className="flex-1">
				<h3 className="text-[16px] font-bold text-success">{result.recommendation.title}</h3>
				<p className="mt-2 text-[12.5px] text-slate-600 leading-relaxed">
					{result.recommendation.text}
				</p>
				<ul className="mt-4 space-y-2">
					{result.recommendation.bullets.map((b, i) => (
						<li key={i} className="flex items-start gap-2 text-[12.5px] text-brand-navy">
							<CheckCircle2 className="h-4 w-4 mt-0.5 text-success shrink-0" />
							<span>{b}</span>
						</li>
					))}
				</ul>
			</div>
		</div>
	)
}
