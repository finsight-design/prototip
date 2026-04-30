import { cn } from "@/lib/utils"

/**
 * Outer "browser/window" shell that wraps the whole app to mimic the
 * macOS-style window seen in the reference screens (with the 3 dots).
 */
export function WindowShell({
	children,
	className,
	background = "white",
}: {
	children: React.ReactNode
	className?: string
	background?: "white" | "light"
}) {
	return (
		<div className="min-h-screen w-full bg-slate-100/80 px-4 py-6 sm:px-8 sm:py-8">
			<div
				className={cn(
					"window-frame mx-auto w-full max-w-[1480px] min-h-[calc(100vh-64px)]",
					background === "light" && "bg-slate-50/40",
					className,
				)}
			>
				<div className="flex items-center gap-1.5 px-5 py-3.5 border-b border-slate-100/80 bg-white">
					<span className="h-3 w-3 rounded-full bg-[#FF5F56]" />
					<span className="h-3 w-3 rounded-full bg-[#FFBD2E]" />
					<span className="h-3 w-3 rounded-full bg-[#27C93F]" />
				</div>
				<div className="relative">{children}</div>
			</div>
		</div>
	)
}
