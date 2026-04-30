export const tl = (n: number) =>
	new Intl.NumberFormat("tr-TR", { style: "currency", currency: "TRY", maximumFractionDigits: 0 })
		.format(n)
		.replace("₺", "₺")

export const tlShort = (n: number) => {
	if (n >= 1_000_000) return `₺${(n / 1_000_000).toFixed(1)}M`
	if (n >= 1_000) return `₺${Math.round(n / 1000)}K`
	return `₺${n}`
}

export const num = (n: number) =>
	new Intl.NumberFormat("tr-TR", { maximumFractionDigits: 0 }).format(n)

export const pct = (n: number) => `${Math.round(n)}%`
