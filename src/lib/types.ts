export interface CompanyDossier {
  name: string
  ticker?: string
  exchange?: string
  overview: {
    description: string
    sector: string
    industry: string
    marketCap?: string
    headquarters?: string
    founded?: string
    website?: string
  }
  financials: {
    revenue?: string
    netProfit?: string
    operatingMargin?: string
    netMargin?: string
    eps?: string
    pe?: string
    debtToEquity?: string
    roe?: string
    roce?: string
    currentRatio?: string
    dividendYield?: string
  }
  shareholding: {
    promoter?: string
    fii?: string
    dii?: string
    public?: string
    recentChanges?: string
  }
  news: Array<{
    title: string
    summary: string
    date?: string
    source?: string
  }>
  strengths: string[]
  risks: string[]
  aiAnalysis: {
    bullCase: string
    bearCase: string
    overall: string
    rating?: "Strong Buy" | "Buy" | "Hold" | "Sell" | "Strong Sell"
  }
  lastUpdated: string
}

export interface WatchlistItem {
  name: string
  sector?: string
  addedAt: string
  lastResearched?: string
  dossier?: CompanyDossier
}

export interface ChatMessage {
  id: string
  role: "user" | "assistant"
  content: string
  timestamp: string
}
