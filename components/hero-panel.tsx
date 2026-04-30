import { Brain, ShieldCheck, TrendingUp } from "lucide-react"
import { Logo } from "@/components/logo"

export function HeroPanel() {
	return (
		<div className="relative flex flex-col justify-center px-12 py-16 lg:px-16">
			{/* Background subtle skyline + waves */}
			<SkylineBackground />

			<div className="relative z-10">
				<Logo size="lg" withTagline />

				<div className="mt-14 max-w-[460px]">
					<span className="block h-1 w-12 rounded-full bg-brand-orange mb-6" />
					<h1 className="text-[40px] leading-[1.1] font-extrabold tracking-tight text-brand-navy">
						Davranışsal Finansal
						<br /> Analiz Platformu
					</h1>
					<p className="mt-6 text-[15px] leading-relaxed text-slate-600 max-w-[420px]">
						Yapay zekâ ile desteklenen davranışsal analiz modellerimizle, daha adil, kapsayıcı ve
						isabetli kredi değerlendirme kararları alın.
					</p>

					<div className="mt-12 grid grid-cols-3 gap-6 max-w-[440px]">
						<Feature
							icon={<Brain className="h-6 w-6" strokeWidth={1.6} />}
							title="Yapay Zekâ"
							subtitle="Destekli Analiz"
						/>
						<Feature
							icon={<ShieldCheck className="h-6 w-6" strokeWidth={1.6} />}
							title="Adil ve Kapsayıcı"
							subtitle="Değerlendirme"
						/>
						<Feature
							icon={<TrendingUp className="h-6 w-6" strokeWidth={1.6} />}
							title="Daha İsabetli"
							subtitle="Kredi Kararları"
						/>
					</div>
				</div>
			</div>
		</div>
	)
}

function Feature({
	icon,
	title,
	subtitle,
}: {
	icon: React.ReactNode
	title: string
	subtitle: string
}) {
	return (
		<div className="flex flex-col items-start">
			<div className="grid h-12 w-12 place-items-center rounded-full bg-white border border-brand-orange-soft text-brand-navy shadow-soft">
				<span className="text-brand-navy">{icon}</span>
			</div>
			<div className="mt-3 text-[12px] font-bold text-brand-navy leading-snug">
				{title}
				<br />
				<span className="text-slate-500 font-medium">{subtitle}</span>
			</div>
		</div>
	)
}

function SkylineBackground() {
	return (
		<div className="pointer-events-none absolute inset-0 overflow-hidden">
			<div className="absolute inset-0 bg-gradient-to-br from-blue-50/60 via-white to-orange-50/30" />
			{/* Skyline silhouette */}
			<svg
				className="absolute bottom-0 left-0 right-0 w-full h-[60%] opacity-[0.18]"
				viewBox="0 0 1200 400"
				preserveAspectRatio="none"
				fill="none"
			>
				<defs>
					<linearGradient id="sky" x1="0" x2="0" y1="0" y2="1">
						<stop offset="0%" stopColor="#1B3470" stopOpacity="0.25" />
						<stop offset="100%" stopColor="#1B3470" stopOpacity="0.55" />
					</linearGradient>
				</defs>
				<path
					d="M0 400 V260 L40 260 V200 L80 200 V230 L120 230 V160 L150 160 V130 L180 130 V210 L230 210 V180 L270 180 V100 L300 100 V70 L330 70 V190 L380 190 V150 L420 150 V220 L470 220 V120 L510 120 V90 L540 90 V200 L590 200 V160 L630 160 V230 L680 230 V170 L720 170 V140 L760 140 V210 L810 210 V120 L850 120 V90 L890 90 V200 L940 200 V160 L990 160 V230 L1050 230 V190 L1100 190 V250 L1200 250 V400 Z"
					fill="url(#sky)"
				/>
			</svg>
			{/* Wave lines */}
			<svg
				className="absolute bottom-8 left-0 right-0 w-full h-[200px] opacity-60"
				viewBox="0 0 1200 200"
				preserveAspectRatio="none"
				fill="none"
			>
				<path
					d="M0 100 Q 200 20, 400 100 T 800 100 T 1200 100"
					stroke="#FF8A3D"
					strokeWidth="1"
					strokeOpacity="0.45"
					fill="none"
				/>
				<path
					d="M0 130 Q 200 60, 400 130 T 800 130 T 1200 130"
					stroke="#1B3470"
					strokeWidth="1"
					strokeOpacity="0.35"
					fill="none"
					strokeDasharray="2 4"
				/>
				<path
					d="M0 160 Q 200 90, 400 160 T 800 160 T 1200 160"
					stroke="#F26B1A"
					strokeWidth="1"
					strokeOpacity="0.25"
					fill="none"
					strokeDasharray="1 3"
				/>
			</svg>
		</div>
	)
}
