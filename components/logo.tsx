import { cn } from "@/lib/utils"
import { APP_NAME, APP_TAGLINE } from "@/lib/constants"

type Size = "sm" | "md" | "lg"

const sizes = {
	sm: { mark: 26, font: "text-lg", tagline: "text-[10px]" },
	md: { mark: 38, font: "text-2xl", tagline: "text-[11px]" },
	lg: { mark: 56, font: "text-[40px] leading-none", tagline: "text-[14px]" },
}

export function Logo({
	size = "md",
	withTagline = true,
	className,
}: {
	size?: Size
	withTagline?: boolean
	className?: string
}) {
	const s = sizes[size]
	return (
		<div className={cn("inline-flex items-center gap-3", className)}>
			<LogoMark size={s.mark} />
			<div className="leading-none">
				<div className={cn("font-extrabold tracking-tight flex items-baseline", s.font)}>
					<span className="text-brand-orange">Fin</span>
					<span className="text-brand-navy">Sight</span>
				</div>
				{withTagline && (
					<div className={cn("font-script text-brand-navy/80 mt-1.5 italic", s.tagline)}>
						{APP_TAGLINE}
					</div>
				)}
				<span className="sr-only">{APP_NAME}</span>
			</div>
		</div>
	)
}

export function LogoMark({ size = 38 }: { size?: number }) {
	return (
		<svg
			width={size}
			height={size}
			viewBox="0 0 64 64"
			fill="none"
			xmlns="http://www.w3.org/2000/svg"
			aria-hidden
		>
			<defs>
				<linearGradient id="lg-orange" x1="0" x2="1" y1="0" y2="1">
					<stop offset="0%" stopColor="#FF8A3D" />
					<stop offset="100%" stopColor="#F26B1A" />
				</linearGradient>
				<linearGradient id="lg-navy" x1="0" x2="1" y1="0" y2="1">
					<stop offset="0%" stopColor="#1B3470" />
					<stop offset="100%" stopColor="#0E1F40" />
				</linearGradient>
			</defs>
			{/* Diamond */}
			<path d="M32 4 L60 32 L32 60 L4 32 Z" fill="url(#lg-navy)" />
			{/* Left orange triangle */}
			<path d="M32 4 L32 60 L4 32 Z" fill="url(#lg-orange)" />
			{/* Inner spark */}
			<path
				d="M32 18 L36 30 L48 32 L36 34 L32 46 L28 34 L16 32 L28 30 Z"
				fill="white"
				opacity="0.92"
			/>
		</svg>
	)
}
