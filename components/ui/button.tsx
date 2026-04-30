import * as React from "react"
import { Slot } from "@radix-ui/react-slot"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils"

const buttonVariants = cva(
	"inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-xl text-sm font-semibold transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange/50 focus-visible:ring-offset-1 disabled:pointer-events-none disabled:opacity-50",
	{
		variants: {
			variant: {
				default:
					"bg-brand-orange text-white shadow-soft hover:bg-brand-orange-light active:bg-brand-orange",
				navy: "bg-brand-navy text-white shadow-soft hover:bg-brand-navy-deep",
				outline:
					"border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 hover:border-slate-300",
				ghost: "text-slate-600 hover:bg-slate-100",
				link: "text-brand-orange underline-offset-4 hover:underline",
				soft: "bg-brand-orange-soft text-brand-orange hover:bg-brand-orange-soft/70",
			},
			size: {
				default: "h-11 px-5 py-2",
				sm: "h-9 px-3.5 text-[13px]",
				lg: "h-12 px-7 text-[15px]",
				icon: "h-10 w-10",
			},
		},
		defaultVariants: { variant: "default", size: "default" },
	},
)

export interface ButtonProps
	extends React.ButtonHTMLAttributes<HTMLButtonElement>, VariantProps<typeof buttonVariants> {
	asChild?: boolean
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
	({ className, variant, size, asChild = false, ...props }, ref) => {
		const Comp = asChild ? Slot : "button"
		return (
			<Comp className={cn(buttonVariants({ variant, size, className }))} ref={ref} {...props} />
		)
	},
)
Button.displayName = "Button"

export { Button, buttonVariants }
