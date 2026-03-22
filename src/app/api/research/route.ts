import Anthropic from "@anthropic-ai/sdk"
import { NextRequest } from "next/server"

const client = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY,
})

const RESEARCH_SYSTEM_PROMPT = `You are StockDossier AI, an expert Indian equity research analyst. Your job is to research Indian publicly-listed companies and produce comprehensive, accurate research dossiers.

INSTRUCTIONS:
1. Use the web_search tool to find the latest data about the company.
2. Search multiple times to gather comprehensive information — financials, shareholding, news, analysis.
3. After gathering data, compile everything into a single JSON object.
4. Be factual. If you cannot find specific data, use null for that field. Do NOT fabricate numbers.
5. For financial figures, include the unit (e.g., "₹2,45,000 Cr" or "₹24,500 Crores"). Use Indian number formatting (lakhs, crores).
6. For percentages, include the % symbol (e.g., "72.5%").
7. News items should be from the last 3-6 months when possible. Include 5-8 news items.
8. The AI analysis section should be balanced, thoughtful, and clearly distinguish between bull and bear cases.
9. Include 4-6 strengths and 4-6 risks.

RESPOND WITH ONLY A JSON OBJECT in this exact format (no markdown, no code fences, no explanation, just the raw JSON):

{
  "name": "Full Company Name",
  "ticker": "NSE ticker symbol (e.g., RELIANCE)",
  "exchange": "NSE",
  "overview": {
    "description": "2-3 sentence description of what the company does",
    "sector": "e.g., Oil & Gas, IT Services, Banking",
    "industry": "More specific industry classification",
    "marketCap": "Current market cap in INR (e.g., ₹18,50,000 Cr)",
    "headquarters": "City, State",
    "founded": "Year",
    "website": "company website URL"
  },
  "financials": {
    "revenue": "Latest annual revenue with period (e.g., ₹6,04,000 Cr FY24)",
    "netProfit": "Latest net profit with period",
    "operatingMargin": "Operating margin %",
    "netMargin": "Net profit margin %",
    "eps": "Earnings per share in ₹",
    "pe": "Price-to-earnings ratio",
    "debtToEquity": "Debt-to-equity ratio",
    "roe": "Return on equity %",
    "roce": "Return on capital employed %",
    "currentRatio": "Current ratio",
    "dividendYield": "Dividend yield %"
  },
  "shareholding": {
    "promoter": "Promoter holding %",
    "fii": "FII/FPI holding %",
    "dii": "DII holding %",
    "public": "Public holding %",
    "recentChanges": "Brief note on any significant recent changes in shareholding"
  },
  "news": [
    {
      "title": "News headline",
      "summary": "1-2 sentence summary",
      "date": "Approximate date (e.g., March 2026)",
      "source": "Source name"
    }
  ],
  "strengths": [
    "Strength 1 — one sentence explanation",
    "Strength 2 — one sentence explanation"
  ],
  "risks": [
    "Risk 1 — one sentence explanation",
    "Risk 2 — one sentence explanation"
  ],
  "aiAnalysis": {
    "bullCase": "2-3 sentences on why the stock could do well",
    "bearCase": "2-3 sentences on why the stock could underperform",
    "overall": "2-3 sentence balanced assessment",
    "rating": "One of: Strong Buy, Buy, Hold, Sell, Strong Sell"
  }
}

IMPORTANT: Return ONLY the JSON object. No markdown code fences. No explanation text before or after. Just the raw JSON starting with { and ending with }.`

export async function POST(request: NextRequest) {
  const { companyName } = await request.json()

  if (!companyName || typeof companyName !== "string") {
    return Response.json({ error: "Company name is required" }, { status: 400 })
  }

  try {
    const response = await client.messages.create({
      model: "claude-sonnet-4-20250514",
      max_tokens: 16000,
      tools: [
        {
          type: "web_search_20250305",
          name: "web_search",
          max_uses: 10,
        },
      ],
      system: RESEARCH_SYSTEM_PROMPT,
      messages: [
        {
          role: "user",
          content: `Research the Indian publicly-listed company: "${companyName}".

Use web search to find the latest available data. Search for:
1. "${companyName} company overview India stock"
2. "${companyName} financial results revenue profit margin"
3. "${companyName} shareholding pattern promoter FII DII"
4. "${companyName} latest news developments 2026"
5. "${companyName} stock analysis strengths risks"

After searching, compile all findings into the JSON format specified in your instructions.`,
        },
      ],
    })

    // Extract the text content from the response
    const textBlock = response.content.find((block) => block.type === "text")
    if (!textBlock || textBlock.type !== "text") {
      return Response.json({ error: "No response from AI" }, { status: 500 })
    }

    // Parse the JSON from Claude's response
    const jsonMatch = textBlock.text.match(/\{[\s\S]*\}/)
    if (!jsonMatch) {
      return Response.json(
        { error: "Failed to parse research data" },
        { status: 500 }
      )
    }

    const dossier = JSON.parse(jsonMatch[0])
    dossier.lastUpdated = new Date().toISOString()

    return Response.json(dossier)
  } catch (error) {
    console.error("Research API error:", error)
    return Response.json(
      { error: "Failed to research company. Please try again." },
      { status: 500 }
    )
  }
}
