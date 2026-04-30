import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils"

const badgeVariants = cva(
	"inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-semibold tracking-wide",
	{
		variants: {
			variant: {
				default: "bg-slate-100 text-slate-600",
				success: "bg-success-soft text-success",
				warning: "bg-amber-100 text-amber-700",
				info: "bg-blue-100 text-blue-700",
				navy: "bg-brand-navy text-white",
				orange: "bg-brand-orange-soft text-brand-orange",
				ghost: "bg-white text-slate-500 border border-slate-200",
			},
		},
		defaultVariants: { variant: "default" },
	},
)

export interface BadgeProps
	extends React.HTMLAttributes<HTMLSpanElement>, VariantProps<typeof badgeVariants> {}

export function Badge({ className, variant, ...props }: BadgeProps) {
	return <span className={cn(badgeVariants({ variant }), className)} {...props} />
}
