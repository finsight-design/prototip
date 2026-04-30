import { Sidebar } from "@/components/sidebar"
import { Topbar } from "@/components/topbar"
import { WindowShell } from "@/components/window-shell"

export function AppShell({
	variant = "default",
	activeId,
	sidebarFooter,
	topbar,
	children,
}: {
	variant?: "default" | "customer" | "report"
	activeId?: string
	sidebarFooter?: "user" | "support" | "platform"
	topbar?: React.ComponentProps<typeof Topbar>
	children: React.ReactNode
}) {
	return (
		<WindowShell>
			<div className="flex min-h-[calc(100vh-120px)]">
				<Sidebar variant={variant} activeId={activeId} footer={sidebarFooter} />
				<div className="flex-1 bg-slate-50/40">
					<Topbar {...topbar} />
					<div className="px-8 pb-10">{children}</div>
				</div>
			</div>
		</WindowShell>
	)
}
