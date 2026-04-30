import { NextResponse } from "next/server"
import { mockService } from "@/lib/mock-service"

export async function POST(req: Request) {
	const body = await req.json().catch(() => ({}))
	return NextResponse.json(mockService.startAnalysis(body?.customerId ?? "cus-482913"))
}
