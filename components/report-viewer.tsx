import {
	ChevronLeft,
	ChevronRight,
	Download,
	FileText,
	Maximize2,
	Printer,
	Search,
	ShieldCheck,
	ZoomIn,
	ZoomOut,
} from "lucide-react"
import type { Report } from "@/lib/types"
import { Badge } from "@/components/ui/badge"

export function ReportViewer({ report }: { report: Report }) {
	return (
		<div className="rounded-2xl border border-slate-200/80 bg-white shadow-card overflow-hidden">
			{/* PDF-like toolbar */}
			<div className="flex items-center justify-between px-4 py-2.5 bg-slate-50 border-b border-slate-200/80 text-slate-500">
				<div className="flex items-center gap-1">
					<ToolBtn>
						<ChevronLeft className="h-4 w-4" />
					</ToolBtn>
					<span className="text-[12px] tabular-nums px-2">1 / {report.meta.pages}</span>
					<ToolBtn>
						<ChevronRight className="h-4 w-4" />
					</ToolBtn>
					<div className="mx-2 h-4 w-px bg-slate-200" />
					<ToolBtn>
						<ZoomOut className="h-4 w-4" />
					</ToolBtn>
					<span className="text-[12px] tabular-nums px-2">100%</span>
					<ToolBtn>
						<ZoomIn className="h-4 w-4" />
					</ToolBtn>
				</div>
				<div className="flex items-center gap-1">
					<ToolBtn>
						<Search className="h-4 w-4" />
					</ToolBtn>
					<ToolBtn>
						<Maximize2 className="h-4 w-4" />
					</ToolBtn>
					<ToolBtn>
						<Printer className="h-4 w-4" />
					</ToolBtn>
					<ToolBtn>
						<Download className="h-4 w-4" />
					</ToolBtn>
				</div>
			</div>

			{/* Report page */}
			<div className="bg-slate-50/60 px-6 py-8">
				<div className="mx-auto max-w-[820px] bg-white rounded-xl border border-slate-200 shadow-soft px-12 py-12 relative">
					{/* Header */}
					<div className="flex items-start justify-between border-b border-slate-200 pb-6">
						<div>
							<div className="flex items-center gap-2 text-brand-orange text-[11px] font-bold uppercase tracking-wider">
								<FileText className="h-3.5 w-3.5" /> FinSight Raporu
							</div>
							<h1 className="mt-2 text-[24px] font-extrabold text-brand-navy tracking-tight">
								Davranışsal Finansal Analiz Raporu
							</h1>
							<div className="mt-2 text-[12px] text-slate-500">
								Müşteri: <strong className="text-brand-navy">{report.customerName}</strong> · Rapor
								No: <strong className="text-brand-navy">{report.meta.reportNo}</strong>
							</div>
						</div>
						<div className="text-right">
							<div className="text-[10px] uppercase tracking-wider text-slate-400 font-bold">
								Genel Skor
							</div>
							<div className="text-[40px] leading-none font-extrabold text-brand-navy">
								{report.score}
								<span className="text-[18px] text-slate-400">/100</span>
							</div>
							<div className="mt-1 inline-flex items-center gap-1 rounded-full bg-success-soft text-success px-2 py-0.5 text-[10px] font-bold">
								<ShieldCheck className="h-3 w-3" /> {report.recommendation}
							</div>
						</div>
					</div>

					{/* Summary */}
					<div className="mt-6 rounded-xl bg-slate-50/70 border border-slate-100 p-5">
						<div className="text-[11px] uppercase tracking-wider text-slate-400 font-bold">
							Yönetici Özeti
						</div>
						<p className="mt-2 text-[13px] text-slate-700 leading-relaxed">{report.summary}</p>
					</div>

					{/* Sections */}
					<div className="mt-8 space-y-9">
						{report.sections.map((s, idx) => (
							<section key={s.id}>
								<div className="flex items-baseline gap-3 mb-3">
									<span className="text-brand-orange text-[11px] font-extrabold tabular-nums">
										{String(idx + 1).padStart(2, "0")}
									</span>
									<h2 className="text-[16px] font-bold text-brand-navy">{s.title}</h2>
									<div className="flex-1 h-px bg-slate-100" />
								</div>

								{s.paragraphs.map((p, i) => (
									<p key={i} className="text-[13px] text-slate-600 leading-relaxed mb-2">
										{p}
									</p>
								))}

								{s.bullets && (
									<ul className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2">
										{s.bullets.map((b, i) => (
											<li key={i} className="flex items-start gap-2 text-[12.5px] text-brand-navy">
												<span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-brand-orange shrink-0" />
												{b}
											</li>
										))}
									</ul>
								)}

								{s.metric && (
									<div className="mt-4 grid grid-cols-2 sm:grid-cols-4 gap-3">
										{s.metric.map((m, i) => (
											<div
												key={i}
												className="rounded-xl border border-slate-100 bg-white px-4 py-3"
											>
												<div className="text-[10.5px] uppercase tracking-wider text-slate-400 font-bold">
													{m.label}
												</div>
												<div className="mt-1 text-[15px] font-extrabold text-brand-navy">
													{m.value}
												</div>
											</div>
										))}
									</div>
								)}

								{s.table && (
									<div className="mt-4 overflow-hidden rounded-xl border border-slate-100">
										<table className="w-full text-left text-[12.5px]">
											<thead className="bg-slate-50 text-slate-500">
												<tr>
													{s.table.columns.map((c, i) => (
														<th
															key={i}
															className="px-4 py-2.5 font-semibold text-[11.5px] uppercase tracking-wider"
														>
															{c}
														</th>
													))}
												</tr>
											</thead>
											<tbody>
												{s.table.rows.map((row, i) => (
													<tr key={i} className="border-t border-slate-100">
														{row.map((cell, j) => (
															<td key={j} className="px-4 py-2.5 text-brand-navy">
																{j === 1 ? (
																	<Badge
																		variant={
																			String(cell).toLowerCase() === "düşük"
																				? "success"
																				: String(cell).toLowerCase() === "orta"
																					? "warning"
																					: "info"
																		}
																	>
																		{cell}
																	</Badge>
																) : (
																	cell
																)}
															</td>
														))}
													</tr>
												))}
											</tbody>
										</table>
									</div>
								)}
							</section>
						))}
					</div>

					{/* Footer */}
					<div className="mt-10 pt-6 border-t border-slate-100 flex items-center justify-between text-[10.5px] text-slate-400">
						<span>
							FinSight · {report.meta.reportNo} · Sayfa 1/{report.meta.pages}
						</span>
						<span>© 2026 FinSight Platformu</span>
					</div>
				</div>
			</div>
		</div>
	)
}

function ToolBtn({ children }: { children: React.ReactNode }) {
	return (
		<button className="grid h-7 w-7 place-items-center rounded-md hover:bg-slate-200/60 text-slate-500 hover:text-brand-navy transition">
			{children}
		</button>
	)
}
