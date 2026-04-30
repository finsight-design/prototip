export type Customer = {
	id: string
	fullName: string
	tckn: string
	customerNo: string
	branch: string
	monthlyNetIncome: number
	extraIncome: number
	rent: number
	sector: string
	companyAge: string
	autoPaymentInstructions: number
	averageBalance: number
	cashFlowTrend: "yukselen" | "duraganstil" | "dusen"
	creditCardOnTimeRatio: number // %
	createdAt: string
}

export type ConnectedSource = {
	id: string
	name: string
	icon: "bank" | "history" | "auto" | "geo"
	detail: string
	status: "connected" | "pending"
}

export type AnalysisResult = {
	id: string
	customerId: string
	customerName: string
	date: string
	score: number
	classification: string // ör. "Güçlü / Kontrollü Onaya Uygun"
	payment: { onTimeRatio: number; trend: string }
	cashflow: { stability: number; trend: string }
	declaration: { score: number; trend: string }
	riskSignal: { level: string; sub: string }
	charts: {
		incomeExpense: { income: number; expense: number; balancePct: number }
		paymentDiscipline: { month: string; ratio: number }[]
		cashflow: { month: string; value: number }[]
		radar: { axis: string; value: number }[]
	}
	recommendation: {
		title: string
		text: string
		bullets: string[]
	}
}

export type Report = {
	id: string
	customerId: string
	customerName: string
	date: string
	score: number
	recommendation: string
	summary: string
	sections: ReportSection[]
	meta: {
		reportNo: string
		type: string
		pages: number
		fileSize: string
		tags: string[]
	}
}

export type ReportSection = {
	id: string
	title: string
	paragraphs: string[]
	bullets?: string[]
	table?: { columns: string[]; rows: (string | number)[][] }
	metric?: { label: string; value: string }[]
}
