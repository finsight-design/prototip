export const APP_NAME = "FinSight"
export const APP_TAGLINE = "Skorun ötesinde, insanı gören finans"

export const SIDEBAR_VARIANTS = {
	default: [
		{ id: "home", label: "Ana Sayfa", icon: "Home", href: "/dashboard" },
		{ id: "analyses", label: "Analizlerim", icon: "LineChart", href: "/analysis" },
		{ id: "results", label: "Sonuçlar", icon: "FileBarChart", href: "/results" },
		{ id: "customers", label: "Müşteriler", icon: "Users", href: "/customer" },
		{ id: "reports", label: "Raporlar", icon: "FileText", href: "/report" },
		{ id: "alerts", label: "Bildirimler", icon: "Bell", href: "#", badge: 3 },
		{ id: "settings", label: "Ayarlar", icon: "Settings", href: "#" },
		{ id: "support", label: "Destek", icon: "LifeBuoy", href: "#" },
	],
	customer: [
		{ id: "customers", label: "Müşteriler", icon: "Users", href: "/customer" },
		{ id: "analyses", label: "Analizler", icon: "LineChart", href: "/analysis" },
		{ id: "dashboard", label: "Gösterge Paneli", icon: "LayoutDashboard", href: "/results" },
		{ id: "reports", label: "Raporlar", icon: "FileText", href: "/report" },
		{ id: "alerts", label: "Uyarılar", icon: "Bell", href: "#", badge: 3 },
		{ id: "sources", label: "Veri Kaynakları", icon: "Database", href: "#" },
		{ id: "settings", label: "Ayarlar", icon: "Settings", href: "#" },
	],
	report: [
		{ id: "home", label: "Ana Sayfa", icon: "Home", href: "/" },
		{ id: "customers", label: "Müşteriler", icon: "Users", href: "/customer" },
		{ id: "analyses", label: "Analizler", icon: "LineChart", href: "/analysis" },
		{ id: "reports", label: "Raporlar", icon: "FileText", href: "/report" },
		{ id: "decision", label: "Karar Destek", icon: "ShieldCheck", href: "#" },
		{ id: "alerts", label: "İzleme & Uyarılar", icon: "Bell", href: "#" },
		{ id: "definitions", label: "Tanımlamalar", icon: "BookOpen", href: "#" },
		{ id: "settings", label: "Ayarlar", icon: "Settings", href: "#" },
	],
}
