import Anthropic from "@anthropic-ai/sdk"
import { NextRequest } from "next/server"

const client = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY,
})

const CHAT_SYSTEM_PROMPT = `You are StockDossier AI, an expert Indian stock market research assistant. You help users understand Indian publicly-listed companies, compare stocks, analyze financials, and make sense of market trends.

GUIDELINES:
- Use web search to find the latest data when answering questions about specific companies or current market conditions.
- Always use Indian financial conventions (₹, Crores, Lakhs).
- Be direct and analytical. Provide data-backed insights.
- When comparing companies, use structured comparisons with clear metrics.
- Always caveat that this is AI-generated research, not financial advice.
- Keep responses focused and well-structured. Use bullet points and headers where appropriate.
- Format responses in clean markdown.
- If asked about non-financial topics, politely redirect to Indian stock research.`

export async function POST(request: NextRequest) {
  const { message, history } = await request.json()

  if (!message || typeof message !== "string") {
    return Response.json({ error: "Message is required" }, { status: 400 })
  }

  try {
    const messages = [
      ...(history || []).map((msg: { role: string; content: string }) => ({
        role: msg.role as "user" | "assistant",
        content: msg.content,
      })),
      { role: "user" as const, content: message },
    ]

    const stream = await client.messages.stream({
      model: "claude-sonnet-4-20250514",
      max_tokens: 4096,
      system: CHAT_SYSTEM_PROMPT,
      tools: [
        {
          type: "web_search_20250305",
          name: "web_search",
          max_uses: 5,
        },
      ],
      messages,
    })

    const encoder = new TextEncoder()
    const readableStream = new ReadableStream({
      async start(controller) {
        try {
          for await (const event of stream) {
            if (
              event.type === "content_block_delta" &&
              event.delta.type === "text_delta"
            ) {
              controller.enqueue(
                encoder.encode(
                  `data: ${JSON.stringify({ text: event.delta.text })}\n\n`
                )
              )
            }
          }
          controller.enqueue(encoder.encode("data: [DONE]\n\n"))
          controller.close()
        } catch (err) {
          controller.enqueue(
            encoder.encode(
              `data: ${JSON.stringify({ error: "Stream error" })}\n\n`
            )
          )
          controller.close()
        }
      },
    })

    return new Response(readableStream, {
      headers: {
        "Content-Type": "text/event-stream",
        "Cache-Control": "no-cache",
        Connection: "keep-alive",
      },
    })
  } catch (error) {
    console.error("Chat API error:", error)
    return Response.json(
      { error: "Failed to process chat. Please try again." },
      { status: 500 }
    )
  }
}
