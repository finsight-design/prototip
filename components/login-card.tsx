"use client"

import { useRouter } from "next/navigation"
import { useState } from "react"
import { ArrowRight, Eye, Lock, Mail, ShieldCheck } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Checkbox } from "@/components/ui/checkbox"

export function LoginCard() {
	const router = useRouter()
	const [email, setEmail] = useState("ornek@banka.com.tr")
	const [pwd, setPwd] = useState("••••••••••••")
	const [show, setShow] = useState(false)

	function onSubmit(e: React.FormEvent) {
		e.preventDefault()
		router.push("/customer")
	}

	return (
		<div className="relative w-full max-w-[460px] rounded-3xl bg-white border border-slate-200/80 shadow-card-lg p-10">
			<div className="flex justify-center">
				<div className="grid h-16 w-16 place-items-center rounded-full bg-brand-orange-soft">
					<Lock className="h-7 w-7 text-brand-orange" strokeWidth={2} />
				</div>
			</div>
			<h2 className="mt-5 text-center text-[26px] font-extrabold text-brand-navy tracking-tight">
				Hoş Geldiniz
			</h2>
			<p className="mt-1.5 text-center text-[14px] text-slate-500">
				FinSight Platformuna giriş yapın.
			</p>

			<form onSubmit={onSubmit} className="mt-8 space-y-4">
				<div className="space-y-1.5">
					<Label htmlFor="email">E-posta</Label>
					<div className="relative">
						<Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
						<Input
							id="email"
							type="email"
							value={email}
							onChange={(e) => setEmail(e.target.value)}
							className="pl-10"
							placeholder="ornek@banka.com.tr"
						/>
					</div>
				</div>

				<div className="space-y-1.5">
					<Label htmlFor="pwd">Şifre</Label>
					<div className="relative">
						<Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
						<Input
							id="pwd"
							type={show ? "text" : "password"}
							value={pwd}
							onChange={(e) => setPwd(e.target.value)}
							className="pl-10 pr-10"
						/>
						<button
							type="button"
							onClick={() => setShow((s) => !s)}
							className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-brand-navy"
						>
							<Eye className="h-4 w-4" />
						</button>
					</div>
				</div>

				<div className="flex items-center justify-between pt-1">
					<label className="flex items-center gap-2 text-[13px] text-brand-navy">
						<Checkbox defaultChecked /> Beni Hatırla
					</label>
					<a
						className="text-[13px] font-medium text-brand-navy/80 hover:text-brand-orange"
						href="#"
					>
						Şifremi Unuttum
					</a>
				</div>

				<Button type="submit" size="lg" className="w-full mt-2">
					Giriş Yap <ArrowRight className="h-4 w-4" />
				</Button>

				<div className="relative py-2">
					<div className="absolute inset-x-0 top-1/2 h-px bg-slate-200" />
					<span className="relative mx-auto block w-fit bg-white px-3 text-[12px] text-slate-400">
						veya
					</span>
				</div>

				<Button type="button" variant="outline" size="lg" className="w-full">
					<ShieldCheck className="h-4 w-4 text-brand-navy" /> Kurumsal SSO ile Giriş Yap
				</Button>
			</form>
		</div>
	)
}
