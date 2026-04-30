import Link from "next/link"
import {
	Activity,
	Calendar,
	CalendarCheck2,
	Download,
	Plus,
	ShieldCheck,
	TrendingUp,
	User,
} from "lucide-react"
import { AppShell } from "@/components/app-shell"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { ScoreHeroCard } from "@/components/score-hero-card"
import { MetricCard } from "@/components/metric-card"
import { RecommendationCard } from "@/components/recommendation-card"
import { IncomeExpenseDonut } from "@/components/charts/donut-chart"
import { PaymentDisciplineBars } from "@/components/charts/bar-chart"
import { CashflowLine } from "@/components/charts/line-chart"
import { ScoreBreakdownRadar } from "@/components/charts/radar-chart"
import { mockService } from "@/lib/mock-service"

export default function ResultsPage() {
	const result = mockService.getResult()
	if (!result) return null

	return (
		<AppShell variant="default" activeId="results" sidebarFooter="user">
			<div className="flex items-start justify-between gap-6 -mt-2 mb-6">
				<div>
					<h1 className="text-[26px] font-extrabold text-brand-navy tracking-tight">
						Davranışsal Finansal Analiz Sonucu
					</h1>
					<div className="mt-2 flex items-center gap-4 text-[12.5px] text-slate-500">
						<span className="flex items-center gap-1.5">
							<User className="h-3.5 w-3.5" /> {result.customerName}
						</span>
						<span className="text-slate-300">|</span>
						<span className="flex items-center gap-1.5">
							<Calendar className="h-3.5 w-3.5" />
							Analiz Tarihi:{" "}
							{new Date(result.date).toLocaleString("tr-TR", {
								day: "2-digit",
								month: "long",
								year: "numeric",
								hour: "2-digit",
								minute: "2-digit",
							})}
						</span>
					</div>
				</div>
				<div className="flex items-center gap-3 shrink-0">
					<Button variant="outline" size="lg" asChild>
						<Link href="/report">
							<Download className="h-4 w-4" /> Raporu İndir
						</Link>
					</Button>
					<Button variant="navy" size="lg" asChild>
						<Link href="/customer">
							<Plus className="h-4 w-4" /> Yeni Analiz Yap
						</Link>
					</Button>
				</div>
			</div>

			{/* Top row: hero score + 4 metric cards */}
			<div className="grid grid-cols-1 xl:grid-cols-[1.4fr_repeat(4,1fr)] gap-5">
				<ScoreHeroCard result={result} />

				<MetricCard
					label="Düzenli Ödeme Oranı"
					value={`${result.payment.onTimeRatio}%`}
					subtitle={result.payment.trend}
					icon={<CalendarCheck2 className="h-5 w-5" />}
					tone="success"
				/>
				<MetricCard
					label="Nakit Akışı İstikrarı"
					value={`${result.cashflow.stability}%`}
					subtitle={result.cashflow.trend}
					icon={<TrendingUp className="h-5 w-5" />}
					tone="info"
				/>
				<MetricCard
					label="Beyan Uyum Skoru"
					value={`${result.declaration.score}%`}
					subtitle={result.declaration.trend}
					icon={<ShieldCheck className="h-5 w-5" />}
					tone="violet"
				/>
				<MetricCard
					label="Risk Sinyali Seviyesi"
					value={result.riskSignal.level}
					subtitle={result.riskSignal.sub}
					icon={<Activity className="h-5 w-5" />}
					tone="orange"
				/>
			</div>

			{/* Charts row */}
			<div className="mt-5 grid grid-cols-1 xl:grid-cols-3 gap-5">
				<Card className="p-6">
					<h3 className="text-[14px] font-bold text-brand-navy">Gelir &amp; Gider Dengesi</h3>
					<div className="mt-5">
						<IncomeExpenseDonut
							income={result.charts.incomeExpense.income}
							expense={result.charts.incomeExpense.expense}
							balancePct={result.charts.incomeExpense.balancePct}
						/>
					</div>
					<div className="mt-4 text-[11px] text-slate-400">Son 6 ay ortalaması</div>
				</Card>

				<Card className="p-6">
					<h3 className="text-[14px] font-bold text-brand-navy">Son 6 Ay Ödeme Disiplini</h3>
					<div className="mt-3">
						<PaymentDisciplineBars data={result.charts.paymentDiscipline} />
					</div>
				</Card>

				<Card className="p-6">
					<h3 className="text-[14px] font-bold text-brand-navy">
						Nakit Akışı İstikrarı (Son 6 Ay)
					</h3>
					<div className="mt-3">
						<CashflowLine data={result.charts.cashflow} />
					</div>
				</Card>
			</div>

			{/* Bottom row: radar + recommendation */}
			<div className="mt-5 grid grid-cols-1 xl:grid-cols-[1fr_1.6fr] gap-5">
				<Card className="p-6">
					<h3 className="text-[14px] font-bold text-brand-navy">Davranışsal Skor Kırılımı</h3>
					<div className="mt-2">
						<ScoreBreakdownRadar data={result.charts.radar} />
					</div>
				</Card>

				<RecommendationCard result={result} />
			</div>

			<div className="mt-8 flex items-center justify-between text-[11.5px] text-slate-400">
				<div className="flex items-center gap-2">
					<ShieldCheck className="h-3.5 w-3.5" />
					Bu analiz, yapay zekâ destekli davranışsal analiz modelleriyle üretilmiştir. Kredi kararı
					için diğer finansal ve operasyonel kriterlerle birlikte değerlendirilmelidir.
				</div>
				<div>
					<span className="font-semibold text-brand-navy">FinSight</span> © 2026 Tüm hakları
					saklıdır.
				</div>
			</div>
		</AppShell>
	)
}
