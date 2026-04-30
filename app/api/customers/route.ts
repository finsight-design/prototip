import { NextResponse } from "next/server"
import { mockService } from "@/lib/mock-service"

export async function GET() {
	return NextResponse.json({ ok: true, data: mockService.listCustomers() })
}

export async function POST(req: Request) {
	const body = await req.json().catch(() => ({}))
	if (body?.draft) {
		return NextResponse.json(mockService.saveDraftCustomer(body))
	}
	const created = mockService.createCustomer(body)
	return NextResponse.json({ ok: true, data: created })
}
