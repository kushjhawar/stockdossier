"use client"

import { IndianRupee } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { CompanyDossier } from "@/lib/types"

const FINANCIAL_FIELDS: { key: keyof CompanyDossier["financials"]; label: string }[] = [
  { key: "revenue", label: "Revenue" },
  { key: "netProfit", label: "Net Profit" },
  { key: "operatingMargin", label: "OPM" },
  { key: "netMargin", label: "NPM" },
  { key: "eps", label: "EPS" },
  { key: "pe", label: "P/E Ratio" },
  { key: "debtToEquity", label: "Debt/Equity" },
  { key: "roe", label: "ROE" },
  { key: "roce", label: "ROCE" },
  { key: "currentRatio", label: "Current Ratio" },
  { key: "dividendYield", label: "Div. Yield" },
]

export function FinancialsCard({ dossier }: { dossier: CompanyDossier }) {
  const f = dossier.financials
  const entries = FINANCIAL_FIELDS.filter((field) => f[field.key])

  return (
    <Card className="border-border/50">
      <CardHeader className="pb-3">
        <CardTitle className="flex items-center gap-2 text-base">
          <IndianRupee className="h-4 w-4 text-primary" />
          Key Financials
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
          {entries.map((field) => (
            <div
              key={field.key}
              className="rounded-lg bg-muted/50 p-3"
            >
              <p className="text-xs text-muted-foreground">{field.label}</p>
              <p className="mt-0.5 text-sm font-semibold">{f[field.key]}</p>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
