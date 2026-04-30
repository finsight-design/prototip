import { Star } from "lucide-react"
import type { AnalysisResult } from "@/lib/types"

export function ScoreHeroCard({ result }: { result: AnalysisResult }) {
	return (
		<div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-brand-navy via-brand-navy to-brand-navy-deep text-white shadow-card-lg p-7 min-h-[230px]">
			{/* Decorative glow */}
			<div className="pointer-events-none absolute -right-20 -top-20 h-60 w-60 rounded-full bg-brand-orange/20 blur-3xl" />
			<div className="pointer-events-none absolute right-1/3 bottom-0 h-40 w-40 rounded-full bg-brand-orange/10 blur-3xl" />

			<div className="relative grid grid-cols-[1fr_auto] gap-6 items-center">
				<div>
					<div className="text-[12px] uppercase tracking-wider text-white/60 font-semibold">
						Davranışsal Finansal Skor
					</div>
					<div className="mt-3 flex items-baseline gap-2">
						<span className="text-[80px] leading-none font-extrabold tracking-tight">
							{result.score}
						</span>
						<span className="text-[22px] text-white/60 font-semibold">/100</span>
					</div>
					<div className="mt-4 inline-flex items-center gap-2 rounded-full bg-success/20 border border-success/30 px-3 py-1.5 text-[12px] font-semibold text-success-soft">
						<span className="h-1.5 w-1.5 rounded-full bg-success-soft" />
						{result.classification}
					</div>
					<p className="mt-4 text-[12.5px] text-white/70 max-w-[360px] leading-relaxed">
						Finansal davranışlarınız, güçlü bir ödeme disiplini ve dengeli nakit yönetimi
						sergilemektedir.
					</p>
				</div>

				<Gauge value={result.score} />
			</div>
		</div>
	)
}

function Gauge({ value }: { value: number }) {
	const r = 70
	const c = Math.PI * r // half circle
	const offset = c - (value / 100) * c
	return (
		<div className="relative w-[180px] h-[150px]">
			<svg viewBox="0 0 200 130" width="180" height="130">
				<defs>
					<linearGradient id="gauge" x1="0" x2="1" y1="0" y2="0">
						<stop offset="0%" stopColor="#34D399" />
						<stop offset="100%" stopColor="#16A34A" />
					</linearGradient>
				</defs>
				{/* Track */}
				<path
					d={`M20 110 A ${r} ${r} 0 0 1 180 110`}
					stroke="rgba(255,255,255,0.12)"
					strokeWidth="14"
					fill="none"
					strokeLinecap="round"
				/>
				{/* Inner glow track */}
				<path
					d={`M40 110 A ${r - 18} ${r - 18} 0 0 1 160 110`}
					stroke="rgba(255,255,255,0.08)"
					strokeWidth="8"
					fill="none"
					strokeLinecap="round"
				/>
				{/* Value arc */}
				<path
					d={`M20 110 A ${r} ${r} 0 0 1 180 110`}
					stroke="url(#gauge)"
					strokeWidth="14"
					fill="none"
					strokeLinecap="round"
					strokeDasharray={c}
					strokeDashoffset={offset}
					style={{ transition: "stroke-dashoffset 600ms ease" }}
				/>
			</svg>
			<div className="absolute inset-x-0 bottom-2 flex flex-col items-center">
				<div className="grid h-9 w-9 place-items-center rounded-full bg-yellow-400 text-yellow-900 shadow-lg">
					<Star className="h-4 w-4" fill="currentColor" />
				</div>
			</div>
		</div>
	)
}
