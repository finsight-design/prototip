# FinSight — Davranışsal Finansal Analiz Platformu (Prototype)

> Skorun ötesinde, insanı gören finans.

Premium, çalışan bir frontend prototipidir. Gerçek backend yok; tüm veriler `data/*.json` üzerinden, mock service ve `app/api/*` route handler'lar ile besleniyor.

## Stack

- Next.js 14 (App Router) · TypeScript
- Tailwind CSS · shadcn/ui tarzı bileşenler
- lucide-react · recharts · framer-motion (gerektiğinde)

## Çalıştırma

```bash
# Node 22 önerilir (Node 18.18+ yeterlidir)
nvm use 22

npm install
npm run dev
# → http://localhost:3000
```

## Sayfalar

| Route       | Ekran                         |
| ----------- | ----------------------------- |
| `/`         | Login / Welcome               |
| `/customer` | Müşteri Bilgileri Giriş Formu |
| `/analysis` | Davranışsal Analiz Çalışıyor  |
| `/results`  | Sonuç Dashboard               |
| `/report`   | Detaylı Rapor (PDF benzeri)   |

## Mock API

| Endpoint                     | Method | Açıklama                 |
| ---------------------------- | ------ | ------------------------ |
| `/api/customers`             | GET    | Müşteri listesi          |
| `/api/customers`             | POST   | Müşteri oluştur / taslak |
| `/api/analysis/start`        | POST   | Analizi başlat           |
| `/api/analysis-results/[id]` | GET    | Analiz sonucu            |
| `/api/reports/[id]`          | GET    | Rapor                    |
| `/api/sources`               | GET    | Bağlı veri kaynakları    |

## Klasör Yapısı

```
app/        → sayfalar + API route handlers
components/ → reusable UI bileşenleri (logo, sidebar, topbar, charts, …)
data/       → tüm mock JSON veriler
lib/        → types, constants, formatters, mock-service, cn util
```

Build: `npm run build` (✓ tüm route'lar derlenmektedir).
