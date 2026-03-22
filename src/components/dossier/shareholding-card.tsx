"use client"

import { PieChart } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { CompanyDossier } from "@/lib/types"

const COLORS = {
  promoter: "bg-primary",
  fii: "bg-chart-1",
  dii: "bg-chart-2",
  public: "bg-chart-4",
}

function parsePercent(val?: string): number {
  if (!val) return 0
  const num = parseFloat(val.replace("%", ""))
  return isNaN(num) ? 0 : num
}

export function ShareholdingCard({ dossier }: { dossier: CompanyDossier }) {
  const s = dossier.shareholding
  const segments = [
    { label: "Promoter", value: parsePercent(s.promoter), color: COLORS.promoter },
    { label: "FII/FPI", value: parsePercent(s.fii), color: COLORS.fii },
    { label: "DII", value: parsePercent(s.dii), color: COLORS.dii },
    { label: "Public", value: parsePercent(s.public), color: COLORS.public },
  ].filter((seg) => seg.value > 0)

  return (
    <Card className="border-border/50">
      <CardHeader className="pb-3">
        <CardTitle className="flex items-center gap-2 text-base">
          <PieChart className="h-4 w-4 text-primary" />
          Shareholding Pattern
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Stacked bar */}
        <div className="flex h-4 w-full overflow-hidden rounded-full">
          {segments.map((seg) => (
            <div
              key={seg.label}
              className={`${seg.color} transition-all`}
              style={{ width: `${seg.value}%` }}
              title={`${seg.label}: ${seg.value}%`}
            />
          ))}
        </div>

        {/* Legend */}
        <div className="grid grid-cols-2 gap-2">
          {segments.map((seg) => (
            <div key={seg.label} className="flex items-center gap-2 text-sm">
              <div className={`h-2.5 w-2.5 rounded-full ${seg.color}`} />
              <span className="text-muted-foreground">{seg.label}</span>
              <span className="ml-auto font-semibold">{seg.value}%</span>
            </div>
          ))}
        </div>

        {/* Recent changes */}
        {s.recentChanges && (
          <p className="text-xs text-muted-foreground border-t border-border/50 pt-3">
            {s.recentChanges}
          </p>
        )}
      </CardContent>
    </Card>
  )
}
