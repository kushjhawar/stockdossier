"use client"

import { Building2, Globe, MapPin, Calendar } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { CompanyDossier } from "@/lib/types"

export function OverviewCard({ dossier }: { dossier: CompanyDossier }) {
  const o = dossier.overview
  return (
    <Card className="border-border/50">
      <CardHeader className="pb-3">
        <CardTitle className="flex items-center gap-2 text-base">
          <Building2 className="h-4 w-4 text-primary" />
          Company Overview
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <p className="text-sm text-muted-foreground leading-relaxed">
          {o.description}
        </p>
        <div className="flex flex-wrap gap-2">
          <Badge variant="secondary">{o.sector}</Badge>
          {o.industry && o.industry !== o.sector && (
            <Badge variant="outline">{o.industry}</Badge>
          )}
        </div>
        <div className="grid grid-cols-2 gap-3 text-sm">
          {o.marketCap && (
            <div>
              <p className="text-muted-foreground text-xs">Market Cap</p>
              <p className="font-semibold">{o.marketCap}</p>
            </div>
          )}
          {o.headquarters && (
            <div className="flex items-start gap-1.5">
              <MapPin className="h-3.5 w-3.5 text-muted-foreground mt-0.5 shrink-0" />
              <div>
                <p className="text-muted-foreground text-xs">Headquarters</p>
                <p className="font-medium">{o.headquarters}</p>
              </div>
            </div>
          )}
          {o.founded && (
            <div className="flex items-start gap-1.5">
              <Calendar className="h-3.5 w-3.5 text-muted-foreground mt-0.5 shrink-0" />
              <div>
                <p className="text-muted-foreground text-xs">Founded</p>
                <p className="font-medium">{o.founded}</p>
              </div>
            </div>
          )}
          {o.website && (
            <div className="flex items-start gap-1.5">
              <Globe className="h-3.5 w-3.5 text-muted-foreground mt-0.5 shrink-0" />
              <div>
                <p className="text-muted-foreground text-xs">Website</p>
                <a
                  href={o.website.startsWith("http") ? o.website : `https://${o.website}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-primary hover:underline text-xs"
                >
                  {o.website.replace(/^https?:\/\//, "")}
                </a>
              </div>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  )
}
