"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import {
  LayoutDashboard,
  Search,
  Trash2,
  RefreshCw,
  Clock,
  ArrowRight,
} from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { WatchlistItem } from "@/lib/types"
import { getWatchlist, removeFromWatchlist } from "@/lib/storage"
import { toast } from "sonner"

export default function DashboardPage() {
  const [watchlist, setWatchlist] = useState<WatchlistItem[]>([])
  const router = useRouter()

  useEffect(() => {
    setWatchlist(getWatchlist())
  }, [])

  function handleRemove(name: string) {
    removeFromWatchlist(name)
    setWatchlist(getWatchlist())
    toast.info(`${name} removed from watchlist`)
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold flex items-center gap-2">
            <LayoutDashboard className="h-6 w-6 text-primary" />
            Watchlist
          </h1>
          <p className="text-sm text-muted-foreground mt-1">
            {watchlist.length} {watchlist.length === 1 ? "company" : "companies"} tracked
          </p>
        </div>
        <Link href="/">
          <Button size="sm">
            <Search className="mr-1.5 h-3.5 w-3.5" />
            Research
          </Button>
        </Link>
      </div>

      {watchlist.length === 0 ? (
        <Card className="border-border/50">
          <CardContent className="flex flex-col items-center justify-center py-20 text-center">
            <LayoutDashboard className="h-12 w-12 text-muted-foreground/50 mb-4" />
            <h3 className="text-lg font-semibold">Your watchlist is empty</h3>
            <p className="mt-1 text-sm text-muted-foreground max-w-sm">
              Search for a company and add it to your watchlist to track it
              here.
            </p>
            <Link href="/">
              <Button className="mt-4">
                <Search className="mr-2 h-4 w-4" />
                Search Companies
              </Button>
            </Link>
          </CardContent>
        </Card>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {watchlist.map((item) => (
            <Card
              key={item.name}
              className="group border-border/50 transition-all hover:border-primary/30"
            >
              <CardContent className="p-4">
                <div className="flex items-start justify-between">
                  <div className="flex-1 min-w-0">
                    <Link
                      href={`/company/${encodeURIComponent(item.name)}`}
                      className="text-base font-semibold hover:text-primary transition-colors truncate block"
                    >
                      {item.name}
                    </Link>
                    {item.sector && (
                      <Badge variant="secondary" className="mt-1 text-xs">
                        {item.sector}
                      </Badge>
                    )}
                  </div>
                  <div className="flex items-center gap-1 ml-2">
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-7 w-7 text-muted-foreground hover:text-primary"
                      onClick={() =>
                        router.push(
                          `/company/${encodeURIComponent(item.name)}`
                        )
                      }
                      title="View dossier"
                    >
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-7 w-7 text-muted-foreground hover:text-destructive"
                      onClick={() => handleRemove(item.name)}
                      title="Remove from watchlist"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </Button>
                  </div>
                </div>

                {/* Meta info */}
                <div className="mt-3 flex items-center gap-3 text-xs text-muted-foreground">
                  <div className="flex items-center gap-1">
                    <Clock className="h-3 w-3" />
                    Added{" "}
                    {new Date(item.addedAt).toLocaleDateString("en-IN", {
                      day: "numeric",
                      month: "short",
                    })}
                  </div>
                  {item.lastResearched && (
                    <div className="flex items-center gap-1">
                      <RefreshCw className="h-3 w-3" />
                      Updated{" "}
                      {new Date(item.lastResearched).toLocaleDateString(
                        "en-IN",
                        { day: "numeric", month: "short" }
                      )}
                    </div>
                  )}
                </div>

                {/* Quick stats from cached dossier */}
                {item.dossier && (
                  <div className="mt-3 grid grid-cols-3 gap-2 border-t border-border/50 pt-3">
                    {item.dossier.financials.pe && (
                      <div>
                        <p className="text-xs text-muted-foreground">P/E</p>
                        <p className="text-sm font-semibold">
                          {item.dossier.financials.pe}
                        </p>
                      </div>
                    )}
                    {item.dossier.financials.roe && (
                      <div>
                        <p className="text-xs text-muted-foreground">ROE</p>
                        <p className="text-sm font-semibold">
                          {item.dossier.financials.roe}
                        </p>
                      </div>
                    )}
                    {item.dossier.aiAnalysis?.rating && (
                      <div>
                        <p className="text-xs text-muted-foreground">Rating</p>
                        <p className="text-sm font-semibold text-primary">
                          {item.dossier.aiAnalysis.rating}
                        </p>
                      </div>
                    )}
                  </div>
                )}
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  )
}
