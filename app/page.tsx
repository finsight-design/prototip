import { Headphones, ShieldCheck } from "lucide-react"
import { HeroPanel } from "@/components/hero-panel"
import { LoginCard } from "@/components/login-card"
import { WindowShell } from "@/components/window-shell"

export default function LoginPage() {
	return (
		<WindowShell>
			<div className="grid grid-cols-1 lg:grid-cols-[1.05fr_1fr] min-h-[calc(100vh-120px)]">
				<HeroPanel />

				<div className="relative flex flex-col items-center justify-center px-10 py-14 bg-gradient-to-br from-white via-white to-orange-50/40">
					<LoginCard />

					<div className="mt-10 flex items-center gap-8 text-[13px] text-slate-500">
						<a className="flex items-center gap-2 hover:text-brand-navy" href="#">
							<Headphones className="h-4 w-4" /> Destek
						</a>
						<a className="flex items-center gap-2 hover:text-brand-navy" href="#">
							<ShieldCheck className="h-4 w-4" /> Gizlilik ve Güvenlik
						</a>
					</div>
				</div>
			</div>
		</WindowShell>
	)
}
