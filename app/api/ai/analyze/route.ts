import { NextRequest, NextResponse } from 'next/server'
import { aiService } from '@/lib/services/ai-service'

export async function POST(request: NextRequest) {
  try {
    const { message } = await request.json()

    if (!message) {
      return NextResponse.json(
        { error: 'Missing message field' },
        { status: 400 }
      )
    }

    const analysis = await aiService.analyzeMessage(message)

    return NextResponse.json(analysis)
  } catch (error) {
    console.error('Message analysis error:', error)
    return NextResponse.json(
      { error: 'Failed to analyze message' },
      { status: 500 }
    )
  }
}
