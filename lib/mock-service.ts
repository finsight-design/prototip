import customers from "@/data/customers.json"
import sources from "@/data/connected-sources.json"
import results from "@/data/analysis-results.json"
import reports from "@/data/reports.json"
import user from "@/data/usermock.json"
import type { AnalysisResult, ConnectedSource, Customer, Report } from "./types"

// In-memory copies so the prototype "feels" CRUD-able without writing to disk.
let _customers: Customer[] = customers as unknown as Customer[]
const _sources: ConnectedSource[] = sources as unknown as ConnectedSource[]
const _results: AnalysisResult[] = results as unknown as AnalysisResult[]
const _reports: Report[] = reports as unknown as Report[]

export const mockService = {
	user: () => user,

	listCustomers: () => _customers,
	getCustomer: (id: string) => _customers.find((c) => c.id === id),
	createCustomer: (input: Omit<Customer, "id" | "createdAt">) => {
		const c: Customer = {
			...input,
			id: `cus-${Math.floor(100000 + Math.random() * 900000)}`,
			createdAt: new Date().toISOString(),
		}
		_customers = [c, ..._customers]
		return c
	},
	saveDraftCustomer: (input: Partial<Customer>) => {
		return { ok: true, draftId: `draft-${Date.now()}`, customer: input }
	},

	listSources: () => _sources,

	startAnalysis: (customerId: string) => {
		return {
			ok: true,
			analysisId: `ar-${Date.now()}`,
			customerId,
			startedAt: new Date().toISOString(),
		}
	},

	listResults: () => _results,
	getResult: (id?: string) =>
		id ? (_results.find((r) => r.id === id) ?? _results[0]) : _results[0],

	listReports: () => _reports,
	getReport: (id?: string) =>
		id ? (_reports.find((r) => r.id === id) ?? _reports[0]) : _reports[0],
}
