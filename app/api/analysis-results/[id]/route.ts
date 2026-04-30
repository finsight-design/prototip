import { NextResponse } from "next/server"
import { mockService } from "@/lib/mock-service"

export async function GET(_: Request, { params }: { params: Promise<{ id: string }> }) {
	const { id } = await params
	const data = mockService.getResult(id)
	return NextResponse.json({ ok: !!data, data })
}
