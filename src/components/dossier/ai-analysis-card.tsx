"use client"

import { Brain, TrendingUp, TrendingDown, Scale } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { CompanyDossier } from "@/lib/types"
import { cn } from "@/lib/utils"

const ratingColors: Record<string, string> = {
  "Strong Buy": "bg-profit/20 text-profit border-profit/30",
  "Buy": "bg-profit/10 text-profit border-profit/20",
  "Hold": "bg-warning/10 text-warning border-warning/20",
  "Sell": "bg-loss/10 text-loss border-loss/20",
  "Strong Sell": "bg-loss/20 text-loss border-loss/30",
}

export function AIAnalysisCard({ dossier }: { dossier: CompanyDossier }) {
  const a = dossier.aiAnalysis
  const ratingClass = a.rating ? ratingColors[a.rating] || "" : ""

  return (
    <Card className="border-primary/20 bg-gradient-to-br from-card to-primary/5">
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center gap-2 text-base">
            <Brain className="h-4 w-4 text-primary" />
            AI Analysis
          </CardTitle>
          {a.rating && (
            <Badge
              variant="outline"
              className={cn("font-semibold text-sm px-3", ratingClass)}
            >
              {a.rating}
            </Badge>
          )}
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Bull Case */}
        <div className="space-y-1.5">
          <div className="flex items-center gap-2">
            <TrendingUp className="h-3.5 w-3.5 text-profit" />
            <p className="text-sm font-semibold text-profit">Bull Case</p>
          </div>
          <p className="text-sm text-muted-foreground leading-relaxed pl-5">
            {a.bullCase}
          </p>
        </div>

        {/* Bear Case */}
        <div className="space-y-1.5">
          <div className="flex items-center gap-2">
            <TrendingDown className="h-3.5 w-3.5 text-loss" />
            <p className="text-sm font-semibold text-loss">Bear Case</p>
          </div>
          <p className="text-sm text-muted-foreground leading-relaxed pl-5">
            {a.bearCase}
          </p>
        </div>

        {/* Overall */}
        <div className="space-y-1.5 border-t border-border/50 pt-4">
          <div className="flex items-center gap-2">
            <Scale className="h-3.5 w-3.5 text-primary" />
            <p className="text-sm font-semibold">Overall Assessment</p>
          </div>
          <p className="text-sm text-muted-foreground leading-relaxed pl-5">
            {a.overall}
          </p>
        </div>
      </CardContent>
    </Card>
  )
}
