import { NextRequest } from 'next/server';
import { openai } from '@ai-sdk/openai';
import { streamText } from 'ai';

export const runtime = 'edge';

export async function POST(request: NextRequest) {
  try {
    const { messages, config } = await request.json();

    const result = await streamText({
      model: openai(config?.model || 'gpt-4-turbo'),
      messages,
      temperature: config?.temperature || 0.7,
      maxTokens: config?.maxTokens || 500,
      system: config?.systemPrompt || 'You are a helpful customer support assistant.',
    });

    return result.toDataStreamResponse();
  } catch (error) {
    console.error('AI chat error:', error);
    return new Response('AI processing failed', { status: 500 });
  }
}
