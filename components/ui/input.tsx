import * as React from "react"
import { cn } from "@/lib/utils"

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {}

const Input = React.forwardRef<HTMLInputElement, InputProps>(
	({ className, type, ...props }, ref) => {
		return (
			<input
				type={type}
				ref={ref}
				className={cn(
					"flex h-11 w-full rounded-xl border border-slate-200 bg-white px-4 py-2 text-[14px] text-brand-navy placeholder:text-slate-400 shadow-soft transition-colors focus-visible:outline-none focus-visible:border-brand-orange focus-visible:ring-4 focus-visible:ring-brand-orange/10 disabled:cursor-not-allowed disabled:opacity-50",
					className,
				)}
				{...props}
			/>
		)
	},
)
Input.displayName = "Input"

export { Input }
