import { CheckSquare, Download, Share2 } from "lucide-react"
import type { Report } from "@/lib/types"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card } from "@/components/ui/card"

export function ReportSidebar({ report }: { report: Report }) {
	return (
		<div className="space-y-5">
			<Card className="p-5 space-y-2.5">
				<Button size="lg" className="w-full">
					<Download className="h-4 w-4" /> PDF İndir
				</Button>
				<Button size="lg" variant="outline" className="w-full">
					<Share2 className="h-4 w-4" /> Raporu Paylaş
				</Button>
				<Button size="lg" variant="navy" className="w-full">
					<CheckSquare className="h-4 w-4" /> Kararı Kaydet
				</Button>
			</Card>

			<Card className="p-5">
				<h4 className="text-[13px] font-bold text-brand-navy">Rapor Bilgileri</h4>
				<dl className="mt-3 space-y-2.5 text-[12px]">
					<Row label="Rapor No" value={report.meta.reportNo} />
					<Row label="Türü" value={report.meta.type} />
					<Row label="Müşteri" value={report.customerName} />
					<Row label="Oluşturma" value={new Date(report.date).toLocaleDateString("tr-TR")} />
					<Row label="Sayfa Sayısı" value={`${report.meta.pages}`} />
					<Row label="Boyut" value={report.meta.fileSize} />
				</dl>
			</Card>

			<Card className="p-5">
				<h4 className="text-[13px] font-bold text-brand-navy">Açıklama</h4>
				<p className="mt-2 text-[12px] text-slate-500 leading-relaxed">
					Bu rapor, FinSight davranışsal analiz motoru tarafından üretilmiştir ve yalnızca yetkili
					kullanıcılar tarafından değerlendirilmek üzere hazırlanmıştır.
				</p>
			</Card>

			<Card className="p-5">
				<h4 className="text-[13px] font-bold text-brand-navy">Etiketler</h4>
				<div className="mt-3 flex flex-wrap gap-2">
					{report.meta.tags.map((t) => (
						<Badge key={t} variant="ghost">
							{t}
						</Badge>
					))}
				</div>
			</Card>
		</div>
	)
}

function Row({ label, value }: { label: string; value: string }) {
	return (
		<div className="flex items-center justify-between gap-4">
			<dt className="text-slate-500">{label}</dt>
			<dd className="font-semibold text-brand-navy text-right truncate">{value}</dd>
		</div>
	)
}
