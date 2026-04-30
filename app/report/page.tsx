import { AppShell } from "@/components/app-shell"
import { ReportViewer } from "@/components/report-viewer"
import { ReportSidebar } from "@/components/report-sidebar"
import { mockService } from "@/lib/mock-service"

export default function ReportPage() {
	const report = mockService.getReport()
	if (!report) return null

	return (
		<AppShell
			variant="report"
			activeId="reports"
			sidebarFooter="platform"
			topbar={{
				showBreadcrumb: [
					{ label: "Ana Sayfa" },
					{ label: "Raporlar" },
					{ label: "Davranışsal Finansal Analiz Raporu" },
				],
				title: { eyebrow: "Detaylı Rapor", main: "Davranışsal Finansal Analiz Raporu" },
			}}
		>
			<div className="grid grid-cols-1 xl:grid-cols-[1fr_320px] gap-6">
				<ReportViewer report={report} />
				<ReportSidebar report={report} />
			</div>
		</AppShell>
	)
}
