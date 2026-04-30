import { Bell, ChevronDown, HelpCircle } from "lucide-react"
import user from "@/data/usermock.json"
import { cn } from "@/lib/utils"

export function Topbar({
	className,
	notifications = 3,
	showHelp = true,
	showBreadcrumb,
	title,
}: {
	className?: string
	notifications?: number
	showHelp?: boolean
	showBreadcrumb?: { label: string; href?: string }[]
	title?: { eyebrow?: string; main: string }
}) {
	return (
		<header className={cn("flex items-center justify-between px-8 pt-6 pb-4", className)}>
			<div>
				{showBreadcrumb && (
					<nav className="flex items-center gap-2 text-[12px] text-slate-500">
						{showBreadcrumb.map((b, i) => (
							<span key={i} className="flex items-center gap-2">
								{i > 0 && <span className="text-slate-300">/</span>}
								<span
									className={cn(i === showBreadcrumb.length - 1 && "text-brand-navy font-medium")}
								>
									{b.label}
								</span>
							</span>
						))}
					</nav>
				)}
				{title && (
					<div className="mt-1.5">
						{title.eyebrow && (
							<div className="text-[11px] uppercase tracking-wider text-slate-400">
								{title.eyebrow}
							</div>
						)}
						<h1 className="text-[22px] font-bold text-brand-navy tracking-tight">{title.main}</h1>
					</div>
				)}
			</div>

			<div className="flex items-center gap-3">
				<button className="relative grid h-10 w-10 place-items-center rounded-full bg-slate-50 text-slate-500 hover:text-brand-navy hover:bg-slate-100 transition">
					<Bell className="h-[18px] w-[18px]" />
					{notifications > 0 && (
						<span className="absolute -top-0.5 -right-0.5 grid h-[18px] min-w-[18px] place-items-center rounded-full bg-brand-orange text-[10px] font-bold text-white px-1">
							{notifications}
						</span>
					)}
				</button>
				{showHelp && (
					<button className="grid h-10 w-10 place-items-center rounded-full bg-slate-50 text-slate-500 hover:text-brand-navy hover:bg-slate-100 transition">
						<HelpCircle className="h-[18px] w-[18px]" />
					</button>
				)}
				<div className="flex items-center gap-3 pl-3 border-l border-slate-200/80">
					<div className="grid h-9 w-9 place-items-center rounded-full bg-brand-navy text-[11px] font-bold text-white">
						{user.initials}
					</div>
					<div className="leading-tight text-right">
						<div className="text-[13px] font-semibold text-brand-navy">{user.name}</div>
						<div className="text-[11px] text-slate-500">{user.role}</div>
					</div>
					<ChevronDown className="h-4 w-4 text-slate-400" />
				</div>
			</div>
		</header>
	)
}
