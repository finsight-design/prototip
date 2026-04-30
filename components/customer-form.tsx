"use client"

import { useRouter } from "next/navigation"
import { useState } from "react"
import { ArrowRight, Save, ShieldCheck, TrendingUp } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card } from "@/components/ui/card"

export function CustomerForm() {
	const router = useRouter()
	const [saving, setSaving] = useState(false)
	const [analyzing, setAnalyzing] = useState(false)

	async function saveDraft() {
		setSaving(true)
		await fetch("/api/customers", { method: "POST", body: JSON.stringify({ draft: true }) }).catch(
			() => {},
		)
		setTimeout(() => setSaving(false), 600)
	}

	async function startAnalysis() {
		setAnalyzing(true)
		await fetch("/api/analysis/start", {
			method: "POST",
			body: JSON.stringify({ customerId: "cus-482913" }),
		}).catch(() => {})
		setTimeout(() => router.push("/analysis"), 350)
	}

	return (
		<div className="space-y-6">
			<SectionCard title="Temel Bilgiler" subtitle="Müşterinin kimlik ve şube bilgileri">
				<div className="grid grid-cols-1 md:grid-cols-2 gap-5">
					<Field label="Ad Soyad" defaultValue="Mehmet Kaya" />
					<Field label="TCKN" defaultValue="12345678901" />
					<Field label="Müşteri No" defaultValue="482913" />
					<Field label="Şube" defaultValue="Maslak Ticari" />
				</div>
			</SectionCard>

			<SectionCard title="Finansal Bilgiler" subtitle="Gelir, gider ve sektör bilgileri">
				<div className="grid grid-cols-1 md:grid-cols-2 gap-5">
					<Field label="Aylık Net Gelir (₺)" defaultValue="145.000" />
					<Field label="Ek Gelir (₺)" defaultValue="28.000" />
					<Field label="Kira Ödemesi (₺)" defaultValue="32.000" />
					<Field label="Sektör" defaultValue="E-ticaret" />
					<Field label="Firma Yaşı" defaultValue="4 yıl" />
				</div>
			</SectionCard>

			<SectionCard
				title="Davranışsal Göstergeler"
				subtitle="Otomatik akan davranış verileri (düzenlenebilir)"
			>
				<div className="grid grid-cols-1 md:grid-cols-2 gap-5">
					<Field label="Otomatik Ödeme Talimatı" defaultValue="6 adet aktif" />
					<Field label="Ortalama Hesap Bakiyesi (₺)" defaultValue="87.500" />

					<div className="space-y-2">
						<Label>Son 6 Ay Nakit Akışı Trendi</Label>
						<div className="rounded-xl border border-slate-200 bg-white px-4 py-3 flex items-center justify-between">
							<MiniTrend />
							<span className="inline-flex items-center gap-1.5 text-success text-[12px] font-semibold">
								<TrendingUp className="h-4 w-4" /> Yükselen
							</span>
						</div>
					</div>

					<div className="space-y-2">
						<Label>Kredi Kartı Düzenli Ödeme Oranı</Label>
						<div className="rounded-xl border border-slate-200 bg-white px-4 py-3">
							<div className="flex items-center justify-between mb-2">
								<span className="text-[12px] text-slate-500">Son 12 ay</span>
								<span className="text-[14px] font-bold text-brand-navy">%92</span>
							</div>
							<div className="h-2 w-full rounded-full bg-slate-100 overflow-hidden">
								<div className="h-full bg-success rounded-full" style={{ width: "92%" }} />
							</div>
						</div>
					</div>
				</div>
			</SectionCard>

			<div className="flex items-center justify-between pt-2">
				<div className="flex items-center gap-2 text-[12px] text-slate-500">
					<ShieldCheck className="h-4 w-4 text-success" />
					Tüm veriler 256-bit SSL ile korunmaktadır.
				</div>
				<div className="flex items-center gap-3">
					<Button variant="outline" size="lg" onClick={saveDraft} disabled={saving}>
						<Save className="h-4 w-4" /> {saving ? "Kaydediliyor…" : "Taslak Kaydet"}
					</Button>
					<Button size="lg" onClick={startAnalysis} disabled={analyzing}>
						{analyzing ? "Başlatılıyor…" : "Analizi Başlat"} <ArrowRight className="h-4 w-4" />
					</Button>
				</div>
			</div>
		</div>
	)
}

function SectionCard({
	title,
	subtitle,
	children,
}: {
	title: string
	subtitle?: string
	children: React.ReactNode
}) {
	return (
		<Card className="p-7">
			<div className="mb-5">
				<h3 className="text-[15px] font-bold text-brand-navy">{title}</h3>
				{subtitle && <p className="mt-0.5 text-[12px] text-slate-500">{subtitle}</p>}
			</div>
			{children}
		</Card>
	)
}

function Field({ label, defaultValue }: { label: string; defaultValue?: string }) {
	return (
		<div className="space-y-1.5">
			<Label>{label}</Label>
			<Input defaultValue={defaultValue} />
		</div>
	)
}

function MiniTrend() {
	return (
		<svg width="120" height="36" viewBox="0 0 120 36" fill="none">
			<polyline
				points="0,28 16,24 32,26 48,18 64,20 80,12 96,16 120,8"
				stroke="#16A34A"
				strokeWidth="2"
				strokeLinecap="round"
				strokeLinejoin="round"
				fill="none"
			/>
			<polyline
				points="0,28 16,24 32,26 48,18 64,20 80,12 96,16 120,8 120,36 0,36"
				fill="#16A34A"
				opacity="0.08"
			/>
		</svg>
	)
}
