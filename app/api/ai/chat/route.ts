import { createOpenAI } from '@ai-sdk/openai'
import { streamText } from 'ai'

export const runtime = 'edge'

export async function POST(req: Request) {
  const { messages } = await req.json()

  const openai = createOpenAI({
    apiKey: process.env.OPENAI_API_KEY || '',
  })

  const result = await streamText({
    model: openai('gpt-4-turbo-preview'),
    messages: [
      {
        role: 'system',
        content: `You are an AI assistant helping to manage WhatsApp conversations. 
                 You can help analyze conversations, suggest responses, summarize chats, 
                 and provide insights. Be helpful, concise, and professional.`,
      },
      ...messages,
    ],
  })

  return result.toDataStreamResponse()
}
