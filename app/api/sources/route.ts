import { NextResponse } from "next/server"
import { mockService } from "@/lib/mock-service"

export async function GET() {
	return NextResponse.json({ ok: true, data: mockService.listSources() })
}
