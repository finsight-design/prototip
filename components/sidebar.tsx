"use client"

import Link from "next/link"
import {
	Bell,
	BookOpen,
	Database,
	FileBarChart,
	FileText,
	Home,
	LayoutDashboard,
	LifeBuoy,
	LineChart,
	LogOut,
	Settings,
	ShieldCheck,
	Users,
} from "lucide-react"
import { Logo } from "@/components/logo"
import { SIDEBAR_VARIANTS } from "@/lib/constants"
import { cn } from "@/lib/utils"
import user from "@/data/usermock.json"

const ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
	Home,
	LineChart,
	FileBarChart,
	Users,
	FileText,
	Bell,
	Settings,
	LifeBuoy,
	LayoutDashboard,
	Database,
	ShieldCheck,
	BookOpen,
}

type Variant = keyof typeof SIDEBAR_VARIANTS

export function Sidebar({
	variant = "default",
	activeId,
	footer = "user",
}: {
	variant?: Variant
	activeId?: string
	footer?: "user" | "support" | "platform"
}) {
	const items = SIDEBAR_VARIANTS[variant]
	return (
		<aside className="flex w-[260px] shrink-0 flex-col border-r border-slate-100 bg-white">
			<div className="px-6 pt-7 pb-6">
				<Logo size="sm" withTagline />
			</div>

			<nav className="flex-1 px-3 pb-4">
				<ul className="space-y-1">
					{items.map((item) => {
						const Icon = ICONS[item.icon] ?? Home
						const active = activeId === item.id
						return (
							<li key={item.id}>
								<Link
									href={item.href}
									className={cn(
										"group flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-[14px] font-medium transition-all",
										active
											? "bg-brand-orange text-white shadow-soft"
											: "text-slate-600 hover:bg-slate-50 hover:text-brand-navy",
									)}
								>
									<Icon
										className={cn(
											"h-[18px] w-[18px] shrink-0",
											active ? "text-white" : "text-slate-400 group-hover:text-brand-navy",
										)}
									/>
									<span className="flex-1">{item.label}</span>
									{"badge" in item && item.badge ? (
										<span
											className={cn(
												"min-w-[20px] rounded-full px-1.5 py-0.5 text-[10px] font-bold tabular-nums",
												active ? "bg-white/20 text-white" : "bg-brand-orange text-white",
											)}
										>
											{item.badge}
										</span>
									) : null}
								</Link>
							</li>
						)
					})}
				</ul>
			</nav>

			<SidebarFooter footer={footer} />
		</aside>
	)
}

function SidebarFooter({ footer }: { footer: "user" | "support" | "platform" }) {
	if (footer === "support") {
		return (
			<div className="m-3 rounded-xl bg-slate-50 border border-slate-100 p-4">
				<div className="text-[12px] font-semibold text-brand-navy">Destek Hattı</div>
				<div className="mt-2 space-y-1.5 text-[12px] text-slate-500">
					<div className="flex items-center gap-2">
						<span className="h-1.5 w-1.5 rounded-full bg-success" /> 0 850 222 11 22
					</div>
					<div className="flex items-center gap-2">
						<span className="h-1.5 w-1.5 rounded-full bg-blue-500" /> destek@finsight.com
					</div>
				</div>
			</div>
		)
	}
	if (footer === "platform") {
		return (
			<div className="m-3 rounded-xl bg-slate-50 border border-slate-100 p-4">
				<div className="text-[12px] font-semibold text-brand-navy">FinSight Platformu</div>
				<div className="mt-1 text-[11px] text-slate-500">Sürüm 1.0.0</div>
				<div className="mt-2 text-[10.5px] text-slate-400">
					© 2026 FinSight. Tüm hakları saklıdır.
				</div>
			</div>
		)
	}
	return (
		<div className="m-3 rounded-xl bg-slate-50/70 border border-slate-100 p-3">
			<div className="flex items-center gap-3">
				<div className="grid h-9 w-9 place-items-center rounded-full bg-white border border-slate-200 text-[12px] font-bold text-brand-navy">
					{user.initials}
				</div>
				<div className="leading-tight">
					<div className="text-[13px] font-semibold text-brand-navy">{user.name}</div>
					<div className="text-[11px] text-slate-500">{user.role}</div>
				</div>
			</div>
			<button className="mt-3 flex w-full items-center gap-2 rounded-lg px-2 py-1.5 text-[12px] text-slate-500 hover:bg-white">
				<LogOut className="h-3.5 w-3.5" /> Çıkış Yap
			</button>
		</div>
	)
}
