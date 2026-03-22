"use client"

import { use, useEffect, useState, useCallback, useRef } from "react"
import { useRouter } from "next/navigation"
import {
  ArrowLeft,
  BookmarkPlus,
  BookmarkCheck,
  RefreshCw,
  AlertCircle,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import { OverviewCard } from "@/components/dossier/overview-card"
import { FinancialsCard } from "@/components/dossier/financials-card"
import { ShareholdingCard } from "@/components/dossier/shareholding-card"
import { NewsCard } from "@/components/dossier/news-card"
import { StrengthsRisksCard } from "@/components/dossier/strengths-risks-card"
import { AIAnalysisCard } from "@/components/dossier/ai-analysis-card"
import { DossierSkeleton, LOADING_MESSAGES } from "@/components/dossier/dossier-skeleton"
import { CompanyDossier } from "@/lib/types"
import {
  addRecentSearch,
  isInWatchlist,
  addToWatchlist,
  removeFromWatchlist,
  getWatchlist,
  updateWatchlistDossier,
} from "@/lib/storage"
import { toast } from "sonner"

export default function CompanyPage({
  params,
}: {
  params: Promise<{ name: string }>
}) {
  const { name } = use(params)
  const companyName = decodeURIComponent(name)
  const router = useRouter()

  const [dossier, setDossier] = useState<CompanyDossier | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [inWatchlist, setInWatchlist] = useState(false)
  const [loadingMsg, setLoadingMsg] = useState(LOADING_MESSAGES[0])
  const msgInterval = useRef<ReturnType<typeof setInterval>>(null)

  const fetchDossier = useCallback(
    async (forceRefresh = false) => {
      // Check cache first
      if (!forceRefresh) {
        const watchlist = getWatchlist()
        const cached = watchlist.find(
          (i) => i.name.toLowerCase() === companyName.toLowerCase()
        )
        if (cached?.dossier) {
          setDossier(cached.dossier)
          setLoading(false)
          return
        }
      }

      setLoading(true)
      setError(null)
      setLoadingMsg(LOADING_MESSAGES[0])

      // Cycle through loading messages
      let msgIdx = 0
      msgInterval.current = setInterval(() => {
        msgIdx = (msgIdx + 1) % LOADING_MESSAGES.length
        setLoadingMsg(LOADING_MESSAGES[msgIdx])
      }, 4000)

      try {
        const res = await fetch("/api/research", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ companyName }),
        })

        if (!res.ok) {
          const data = await res.json()
          throw new Error(data.error || "Research failed")
        }

        const data: CompanyDossier = await res.json()
        setDossier(data)
        addRecentSearch(data.name || companyName)

        // Update watchlist cache if in watchlist
        if (isInWatchlist(companyName)) {
          updateWatchlistDossier(companyName, data)
        }
      } catch (err) {
        setError(err instanceof Error ? err.message : "Something went wrong")
      } finally {
        setLoading(false)
        if (msgInterval.current) clearInterval(msgInterval.current)
      }
    },
    [companyName]
  )

  useEffect(() => {
    fetchDossier()
    setInWatchlist(isInWatchlist(companyName))
    return () => {
      if (msgInterval.current) clearInterval(msgInterval.current)
    }
  }, [fetchDossier, companyName])

  function toggleWatchlist() {
    if (inWatchlist) {
      removeFromWatchlist(companyName)
      setInWatchlist(false)
      toast.info("Removed from watchlist")
    } else {
      addToWatchlist({
        name: dossier?.name || companyName,
        sector: dossier?.overview?.sector,
        addedAt: new Date().toISOString(),
        lastResearched: new Date().toISOString(),
        dossier: dossier || undefined,
      })
      setInWatchlist(true)
      toast.success("Added to watchlist")
    }
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6">
      {/* Back button */}
      <Button
        variant="ghost"
        size="sm"
        onClick={() => router.back()}
        className="mb-4 -ml-2 text-muted-foreground"
      >
        <ArrowLeft className="mr-1 h-4 w-4" />
        Back
      </Button>

      {loading ? (
        <DossierSkeleton message={loadingMsg} />
      ) : error ? (
        <Card className="border-destructive/50">
          <CardContent className="flex flex-col items-center justify-center py-16 text-center">
            <AlertCircle className="h-12 w-12 text-destructive mb-4" />
            <h3 className="text-lg font-semibold">Research Failed</h3>
            <p className="mt-1 text-sm text-muted-foreground max-w-md">
              {error}
            </p>
            <Button
              onClick={() => fetchDossier(true)}
              className="mt-4"
            >
              <RefreshCw className="mr-2 h-4 w-4" />
              Try Again
            </Button>
          </CardContent>
        </Card>
      ) : dossier ? (
        <div className="space-y-6">
          {/* Header */}
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-3 flex-wrap">
              <h1 className="text-2xl font-bold sm:text-3xl">
                {dossier.name}
              </h1>
              {dossier.ticker && (
                <Badge variant="secondary" className="font-mono">
                  {dossier.ticker}
                </Badge>
              )}
              {dossier.exchange && (
                <Badge variant="outline">{dossier.exchange}</Badge>
              )}
            </div>
            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => fetchDossier(true)}
              >
                <RefreshCw className="mr-1.5 h-3.5 w-3.5" />
                Refresh
              </Button>
              <Button
                variant={inWatchlist ? "secondary" : "default"}
                size="sm"
                onClick={toggleWatchlist}
              >
                {inWatchlist ? (
                  <>
                    <BookmarkCheck className="mr-1.5 h-3.5 w-3.5" />
                    In Watchlist
                  </>
                ) : (
                  <>
                    <BookmarkPlus className="mr-1.5 h-3.5 w-3.5" />
                    Add to Watchlist
                  </>
                )}
              </Button>
            </div>
          </div>

          {/* Last updated */}
          {dossier.lastUpdated && (
            <p className="text-xs text-muted-foreground">
              Last updated:{" "}
              {new Date(dossier.lastUpdated).toLocaleString("en-IN", {
                dateStyle: "medium",
                timeStyle: "short",
              })}
            </p>
          )}

          {/* Dossier content */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
            {/* Left column (wider) */}
            <div className="lg:col-span-2 space-y-4">
              <OverviewCard dossier={dossier} />
              <FinancialsCard dossier={dossier} />
              <ShareholdingCard dossier={dossier} />
            </div>

            {/* Right column */}
            <div className="space-y-4">
              <AIAnalysisCard dossier={dossier} />
            </div>
          </div>

          {/* Full width sections */}
          <StrengthsRisksCard dossier={dossier} />
          <NewsCard dossier={dossier} />
        </div>
      ) : null}
    </div>
  )
}
