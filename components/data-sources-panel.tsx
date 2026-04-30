import {
	Banknote,
	CheckCircle2,
	Database,
	History,
	MapPin,
	Repeat2,
	ShieldCheck,
} from "lucide-react"
import sources from "@/data/connected-sources.json"
import type { ConnectedSource } from "@/lib/types"
import { Card } from "@/components/ui/card"

const ICONS = {
	bank: Banknote,
	history: History,
	auto: Repeat2,
	geo: MapPin,
} as const

export function DataSourcesPanel() {
	const items = sources as unknown as ConnectedSource[]
	return (
		<Card className="p-6">
			<div className="flex items-center gap-2 mb-5">
				<div className="grid h-8 w-8 place-items-center rounded-lg bg-brand-orange-soft text-brand-orange">
					<Database className="h-4 w-4" />
				</div>
				<div>
					<h3 className="text-[14px] font-bold text-brand-navy">Bağlı Veri Kaynakları</h3>
					<p className="text-[11px] text-slate-500">Yüklü ve canlı veri akışları</p>
				</div>
			</div>

			<ul className="space-y-3">
				{items.map((s) => {
					const Icon = ICONS[s.icon]
					return (
						<li
							key={s.id}
							className="flex items-start gap-3 rounded-xl border border-slate-100 bg-slate-50/40 p-3.5"
						>
							<div className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-white border border-slate-200 text-brand-navy">
								<Icon className="h-4 w-4" />
							</div>
							<div className="flex-1 min-w-0">
								<div className="flex items-center justify-between gap-2">
									<span className="text-[13px] font-semibold text-brand-navy truncate">
										{s.name}
									</span>
									<span className="inline-flex items-center gap-1 rounded-full bg-success-soft text-success px-2 py-0.5 text-[10px] font-bold">
										<CheckCircle2 className="h-3 w-3" /> Bağlandı
									</span>
								</div>
								<p className="text-[11.5px] text-slate-500 mt-0.5">{s.detail}</p>
							</div>
						</li>
					)
				})}
			</ul>

			<div className="mt-5 rounded-xl bg-success-soft/60 border border-success/20 px-4 py-3 flex items-center gap-2">
				<ShieldCheck className="h-4 w-4 text-success" />
				<span className="text-[12px] font-medium text-success">
					Tüm veri kaynakları başarıyla bağlandı.
				</span>
			</div>
		</Card>
	)
}
