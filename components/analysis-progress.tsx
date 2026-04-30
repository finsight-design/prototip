"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import {
	Activity,
	BadgeCheck,
	Banknote,
	Building2,
	CheckCircle2,
	CreditCard,
	Database,
	Loader2,
	MapPin,
	Receipt,
	ShieldCheck,
	TrendingUp,
	Wallet,
} from "lucide-react"
import { Logo } from "@/components/logo"
import { WindowShell } from "@/components/window-shell"
import { Card } from "@/components/ui/card"
import { cn } from "@/lib/utils"

const STAGES = [
	{ id: 1, label: "Kira ödemeleri inceleniyor", icon: Receipt },
	{ id: 2, label: "Nakit akışı analiz ediliyor", icon: TrendingUp },
	{ id: 3, label: "Ödeme talimatları harmanlanıyor", icon: Banknote },
	{ id: 4, label: "Gelir düzeni doğrulanıyor", icon: Wallet },
	{ id: 5, label: "Mikro-coğrafya verisi eşleştiriliyor", icon: MapPin },
	{ id: 6, label: "Kart ve kredi davranışları değerlendiriliyor", icon: CreditCard },
	{ id: 7, label: "Yan gelir beyanı kontrol ediliyor", icon: BadgeCheck },
]

export function AnalysisProgress() {
	const router = useRouter()
	const [progress, setProgress] = useState(78)
	const [activeStage, setActiveStage] = useState(4) // index of "Mikro-coğrafya"

	useEffect(() => {
		const t = setInterval(() => {
			setProgress((p) => (p < 96 ? p + 1 : p))
		}, 320)
		const goto = setTimeout(() => router.push("/results"), 4500)
		return () => {
			clearInterval(t)
			clearTimeout(goto)
		}
	}, [router])

	return (
		<WindowShell>
			<div className="px-10 lg:px-14 pt-8 pb-12 min-h-[calc(100vh-120px)] bg-gradient-to-b from-white via-white to-slate-50/40">
				<div className="flex items-center justify-between">
					<Logo size="sm" withTagline />
					<div className="flex items-center gap-2 rounded-full bg-success-soft border border-success/20 px-3.5 py-1.5">
						<ShieldCheck className="h-4 w-4 text-success" />
						<div className="leading-tight">
							<div className="text-[12px] font-bold text-success">Güvenli Analiz</div>
							<div className="text-[10px] text-success/80">Verileriniz şifrelenerek işleniyor</div>
						</div>
					</div>
				</div>

				<div className="mt-10 text-center">
					<h1 className="text-[34px] font-extrabold text-brand-navy tracking-tight">
						Davranışsal Analiz Çalışıyor
					</h1>
					<p className="mt-2 text-[14px] text-slate-500 max-w-[560px] mx-auto">
						Mehmet Kaya'ya ait finansal davranış verileri, yapay zekâ modellerimiz tarafından gerçek
						zamanlı işleniyor.
					</p>
				</div>

				{/* Progress ring */}
				<div className="mt-10 flex justify-center">
					<ProgressRing value={progress} />
				</div>

				{/* Stages */}
				<div className="mt-12 grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-3">
					{STAGES.map((stage, idx) => {
						const state = idx < activeStage ? "done" : idx === activeStage ? "active" : "queued"
						const Icon = stage.icon
						return (
							<div
								key={stage.id}
								className={cn(
									"relative rounded-2xl border p-4 transition-colors",
									state === "done" && "bg-success-soft/40 border-success/20 text-success",
									state === "active" && "bg-brand-navy text-white border-brand-navy shadow-card",
									state === "queued" && "bg-white border-slate-200 text-slate-400",
								)}
							>
								<div
									className={cn(
										"grid h-9 w-9 place-items-center rounded-xl mb-3",
										state === "done" && "bg-white/60 text-success",
										state === "active" && "bg-white/15 text-white",
										state === "queued" && "bg-slate-50 text-slate-400",
									)}
								>
									{state === "done" ? (
										<CheckCircle2 className="h-5 w-5" />
									) : state === "active" ? (
										<Loader2 className="h-5 w-5 animate-spin" />
									) : (
										<Icon className="h-5 w-5" />
									)}
								</div>
								<div
									className={cn(
										"text-[12px] font-semibold leading-tight",
										state === "active" && "text-white",
										state === "done" && "text-success",
										state === "queued" && "text-slate-500",
									)}
								>
									{stage.label}
								</div>
								<div
									className={cn(
										"mt-2 text-[10px] uppercase tracking-wider font-bold",
										state === "done" && "text-success/80",
										state === "active" && "text-white/70",
										state === "queued" && "text-slate-400",
									)}
								>
									{state === "done" ? "Tamamlandı" : state === "active" ? "İşleniyor" : "Sırada"}
								</div>
							</div>
						)
					})}
				</div>

				{/* Bottom metric cards */}
				<div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-5">
					<MetricCard
						icon={<Database className="h-4 w-4" />}
						label="İncelenen veri noktası"
						value="1.842"
						chart={<DotsChart />}
					/>
					<MetricCard
						icon={<Activity className="h-4 w-4" />}
						label="Veri kaynağı"
						value="7"
						chart={<MiniBars />}
					/>
					<MetricCard
						icon={<Building2 className="h-4 w-4" />}
						label="Tahmini kalan süre"
						value="00:42"
						chart={<MiniLine />}
					/>
				</div>

				<p className="mt-10 text-center text-[12px] text-slate-400 flex items-center justify-center gap-2">
					<ShieldCheck className="h-3.5 w-3.5" />
					Tüm analizler KVKK ve bankacılık güvenlik standartlarına uygun olarak
					gerçekleştirilmektedir.
				</p>
			</div>
		</WindowShell>
	)
}

function ProgressRing({ value }: { value: number }) {
	const r = 110
	const c = 2 * Math.PI * r
	const offset = c - (value / 100) * c
	return (
		<div className="relative">
			{/* Outer halo */}
			<div className="absolute inset-0 -m-6 rounded-full bg-gradient-to-br from-brand-orange/15 via-transparent to-brand-navy/10 blur-2xl" />
			<svg width="280" height="280" viewBox="0 0 280 280">
				<defs>
					<linearGradient id="ring" x1="0" x2="1" y1="0" y2="1">
						<stop offset="0%" stopColor="#FF8A3D" />
						<stop offset="100%" stopColor="#F26B1A" />
					</linearGradient>
				</defs>
				{/* Track */}
				<circle cx="140" cy="140" r={r} stroke="#EEF2F9" strokeWidth="14" fill="none" />
				{/* Progress */}
				<circle
					cx="140"
					cy="140"
					r={r}
					stroke="url(#ring)"
					strokeWidth="14"
					fill="none"
					strokeLinecap="round"
					strokeDasharray={c}
					strokeDashoffset={offset}
					transform="rotate(-90 140 140)"
					style={{ transition: "stroke-dashoffset 400ms ease" }}
				/>
				{/* Inner ring */}
				<circle
					cx="140"
					cy="140"
					r="86"
					stroke="#EEF2F9"
					strokeWidth="2"
					fill="none"
					strokeDasharray="2 6"
				/>
			</svg>
			<div className="absolute inset-0 flex flex-col items-center justify-center">
				<span className="text-[11px] uppercase tracking-[0.2em] text-slate-400 font-bold">
					İlerleme
				</span>
				<span className="text-[64px] leading-none font-extrabold text-brand-navy mt-2 tabular-nums">
					{value}
					<span className="text-[28px] text-brand-orange align-top">%</span>
				</span>
				<span className="text-[12px] text-slate-500 mt-2">Analiz aşaması: 5 / 7</span>
			</div>
		</div>
	)
}

function MetricCard({
	icon,
	label,
	value,
	chart,
}: {
	icon: React.ReactNode
	label: string
	value: string
	chart: React.ReactNode
}) {
	return (
		<Card className="p-5 flex items-center gap-5">
			<div className="grid h-11 w-11 place-items-center rounded-xl bg-brand-orange-soft text-brand-orange">
				{icon}
			</div>
			<div className="flex-1">
				<div className="text-[12px] text-slate-500">{label}</div>
				<div className="text-[24px] font-extrabold text-brand-navy tabular-nums">{value}</div>
			</div>
			<div className="hidden sm:block">{chart}</div>
		</Card>
	)
}

function DotsChart() {
	return (
		<svg width="80" height="36" viewBox="0 0 80 36">
			{[6, 14, 22, 30, 38, 46, 54, 62, 70].map((x, i) => (
				<circle
					key={i}
					cx={x}
					cy={28 - (i % 4) * 5}
					r="2"
					fill="#F26B1A"
					opacity={0.4 + (i % 4) * 0.15}
				/>
			))}
		</svg>
	)
}
function MiniBars() {
	return (
		<svg width="80" height="36" viewBox="0 0 80 36">
			{[12, 8, 14, 20, 16, 24, 18].map((h, i) => (
				<rect
					key={i}
					x={i * 11 + 4}
					y={32 - h}
					width="6"
					height={h}
					rx="1.5"
					fill="#1B3470"
					opacity={0.7}
				/>
			))}
		</svg>
	)
}
function MiniLine() {
	return (
		<svg width="80" height="36" viewBox="0 0 80 36">
			<polyline
				points="0,28 12,22 24,24 36,16 48,18 60,10 72,14 80,8"
				stroke="#16A34A"
				strokeWidth="2"
				fill="none"
				strokeLinecap="round"
			/>
		</svg>
	)
}
