import { AppShell } from "@/components/app-shell"
import { CustomerForm } from "@/components/customer-form"
import { DataSourcesPanel } from "@/components/data-sources-panel"

export default function CustomerPage() {
	return (
		<AppShell
			variant="customer"
			activeId="customers"
			sidebarFooter="support"
			topbar={{
				title: { eyebrow: "Yeni Analiz", main: "Müşteri Bilgileri" },
			}}
		>
			<div className="mb-6">
				<p className="text-[13px] text-slate-500 max-w-[640px]">
					Davranışsal finansal analiz başlatmak için müşteri verilerini girin. Tüm alanlar
					düzenlenebilir; gerekli durumlarda taslak olarak kaydedebilirsiniz.
				</p>
			</div>

			<div className="grid grid-cols-1 xl:grid-cols-[1fr_360px] gap-6">
				<CustomerForm />
				<div className="xl:sticky xl:top-6 self-start">
					<DataSourcesPanel />
				</div>
			</div>
		</AppShell>
	)
}
