"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import {
  TrendingUp,
  Brain,
  Shield,
  Zap,
  ArrowRight,
  Clock,
} from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { SearchBar } from "@/components/search-bar"
import { getRecentSearches } from "@/lib/storage"

const POPULAR_COMPANIES = [
  { name: "Reliance Industries", sector: "Oil & Gas" },
  { name: "TCS", sector: "IT Services" },
  { name: "HDFC Bank", sector: "Banking" },
  { name: "Infosys", sector: "IT Services" },
  { name: "ITC", sector: "FMCG" },
  { name: "Bharti Airtel", sector: "Telecom" },
  { name: "SBI", sector: "Banking" },
  { name: "HUL", sector: "FMCG" },
  { name: "ICICI Bank", sector: "Banking" },
  { name: "L&T", sector: "Infrastructure" },
  { name: "Tata Motors", sector: "Automobile" },
  { name: "Bajaj Finance", sector: "Finance" },
]

const FEATURES = [
  {
    icon: Brain,
    title: "AI-Powered Research",
    description: "Claude AI searches the web and compiles a comprehensive dossier on any company",
  },
  {
    icon: Zap,
    title: "60-Second Dossier",
    description: "Get financials, shareholding, news, and analysis — all in one place",
  },
  {
    icon: Shield,
    title: "Bull & Bear Analysis",
    description: "Balanced AI insights with risk assessment and investment thesis",
  },
]

export default function HomePage() {
  const [recentSearches, setRecentSearches] = useState<string[]>([])

  useEffect(() => {
    setRecentSearches(getRecentSearches())
  }, [])

  return (
    <div className="flex flex-col">
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-primary/5 via-transparent to-transparent" />
        <div className="relative mx-auto max-w-4xl px-4 pt-20 pb-16 text-center sm:px-6 sm:pt-28 sm:pb-20">
          <Badge variant="secondary" className="mb-6 px-3 py-1">
            <TrendingUp className="mr-1.5 h-3 w-3" />
            AI-Powered Stock Research
          </Badge>
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
            Research any Indian stock
            <span className="block text-primary">in 60 seconds</span>
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground sm:mt-6">
            Get comprehensive company dossiers powered by AI — financials,
            shareholding, news, strengths, risks, and analyst opinions. All in
            one place.
          </p>

          <div className="mx-auto mt-8 max-w-xl sm:mt-10">
            <SearchBar size="lg" />
          </div>

          {/* Recent searches */}
          {recentSearches.length > 0 && (
            <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
              <Clock className="h-3.5 w-3.5 text-muted-foreground" />
              {recentSearches.slice(0, 5).map((name) => (
                <Link
                  key={name}
                  href={`/company/${encodeURIComponent(name)}`}
                >
                  <Badge
                    variant="outline"
                    className="cursor-pointer hover:bg-accent transition-colors"
                  >
                    {name}
                  </Badge>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Features */}
      <section className="mx-auto max-w-5xl px-4 pb-12 sm:px-6">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          {FEATURES.map((feature) => (
            <Card
              key={feature.title}
              className="border-border/50 bg-card/50"
            >
              <CardContent className="pt-6">
                <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                  <feature.icon className="h-5 w-5 text-primary" />
                </div>
                <h3 className="font-semibold">{feature.title}</h3>
                <p className="mt-1 text-sm text-muted-foreground">
                  {feature.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Popular companies */}
      <section className="mx-auto max-w-5xl px-4 pb-16 sm:px-6">
        <h2 className="mb-4 text-lg font-semibold">Popular Companies</h2>
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
          {POPULAR_COMPANIES.map((company) => (
            <Link
              key={company.name}
              href={`/company/${encodeURIComponent(company.name)}`}
            >
              <Card className="group cursor-pointer border-border/50 bg-card/50 transition-all hover:border-primary/30 hover:bg-accent/50">
                <CardContent className="p-3">
                  <p className="text-sm font-medium group-hover:text-primary transition-colors truncate">
                    {company.name}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {company.sector}
                  </p>
                  <ArrowRight className="mt-1 h-3 w-3 text-muted-foreground/50 transition-transform group-hover:translate-x-0.5 group-hover:text-primary" />
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </section>
    </div>
  )
}
