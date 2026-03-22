"use client"

import { Newspaper } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { CompanyDossier } from "@/lib/types"

export function NewsCard({ dossier }: { dossier: CompanyDossier }) {
  if (!dossier.news || dossier.news.length === 0) return null

  return (
    <Card className="border-border/50">
      <CardHeader className="pb-3">
        <CardTitle className="flex items-center gap-2 text-base">
          <Newspaper className="h-4 w-4 text-primary" />
          Recent News & Developments
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {dossier.news.map((item, i) => (
            <div
              key={i}
              className="rounded-lg bg-muted/30 p-3 space-y-1.5"
            >
              <p className="text-sm font-medium leading-snug">{item.title}</p>
              <p className="text-xs text-muted-foreground leading-relaxed">
                {item.summary}
              </p>
              <div className="flex items-center gap-2">
                {item.date && (
                  <Badge variant="outline" className="text-xs px-1.5 py-0">
                    {item.date}
                  </Badge>
                )}
                {item.source && (
                  <span className="text-xs text-muted-foreground">
                    {item.source}
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
