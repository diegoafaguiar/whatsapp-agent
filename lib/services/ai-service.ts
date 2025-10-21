import { createOpenAI } from '@ai-sdk/openai'
import { generateText, streamText } from 'ai'

/**
 * AI Service for generating responses using AI SDK
 * Supports multiple providers (OpenAI, Anthropic, etc.)
 */
export const aiService = {
  /**
   * Generate AI response for WhatsApp message
   */
  async generateResponse(
    message: string,
    conversationHistory: Array<{ role: 'user' | 'assistant'; content: string }> = []
  ): Promise<string> {
    const openai = createOpenAI({
      apiKey: process.env.OPENAI_API_KEY,
    })

    try {
      const { text } = await generateText({
        model: openai('gpt-4-turbo-preview'),
        messages: [
          {
            role: 'system',
            content: `You are a helpful WhatsApp assistant. Be concise, friendly, and professional. 
                     Keep responses brief as they will be sent via WhatsApp.`,
          },
          ...conversationHistory,
          {
            role: 'user',
            content: message,
          },
        ],
        maxTokens: 500,
      })

      return text
    } catch (error) {
      console.error('AI generation failed:', error)
      throw error
    }
  },

  /**
   * Stream AI response for real-time updates
   */
  async streamResponse(
    message: string,
    conversationHistory: Array<{ role: 'user' | 'assistant'; content: string }> = []
  ) {
    const openai = createOpenAI({
      apiKey: process.env.OPENAI_API_KEY,
    })

    try {
      const result = await streamText({
        model: openai('gpt-4-turbo-preview'),
        messages: [
          {
            role: 'system',
            content: `You are a helpful WhatsApp assistant. Be concise, friendly, and professional.`,
          },
          ...conversationHistory,
          {
            role: 'user',
            content: message,
          },
        ],
      })

      return result.textStream
    } catch (error) {
      console.error('AI streaming failed:', error)
      throw error
    }
  },

  /**
   * Analyze message sentiment and intent
   */
  async analyzeMessage(message: string): Promise<{
    sentiment: 'positive' | 'neutral' | 'negative'
    intent: string
    confidence: number
  }> {
    const openai = createOpenAI({
      apiKey: process.env.OPENAI_API_KEY,
    })

    try {
      const { text } = await generateText({
        model: openai('gpt-4-turbo-preview'),
        messages: [
          {
            role: 'system',
            content: `Analyze the sentiment and intent of messages. 
                     Respond in JSON format: {"sentiment": "positive|neutral|negative", "intent": "description", "confidence": 0-1}`,
          },
          {
            role: 'user',
            content: message,
          },
        ],
      })

      return JSON.parse(text)
    } catch (error) {
      console.error('Message analysis failed:', error)
      return { sentiment: 'neutral', intent: 'unknown', confidence: 0 }
    }
  },
}
