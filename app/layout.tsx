import type { Metadata } from "next"
import { Inter, Caveat } from "next/font/google"
import "./globals.css"

const inter = Inter({
	subsets: ["latin", "latin-ext"],
	variable: "--font-inter",
	display: "swap",
})

const caveat = Caveat({
	subsets: ["latin", "latin-ext"],
	variable: "--font-script",
	weight: ["500", "600"],
	display: "swap",
})

export const metadata: Metadata = {
	title: "FinSight — Davranışsal Finansal Analiz Platformu",
	description:
		"Skorun ötesinde, insanı gören finans. Yapay zekâ destekli davranışsal kredi değerlendirme platformu.",
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
	return (
		<html lang="tr" className={`${inter.variable} ${caveat.variable}`}>
			<body className="font-sans">{children}</body>
		</html>
	)
}
