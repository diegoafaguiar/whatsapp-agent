import { NextRequest, NextResponse } from 'next/server'
import { elevenLabsService } from '@/lib/services/elevenlabs-service'

export async function POST(request: NextRequest) {
  try {
    const { text, voiceId } = await request.json()

    if (!text) {
      return NextResponse.json(
        { error: 'Missing text field' },
        { status: 400 }
      )
    }

    const audioBuffer = await elevenLabsService.textToSpeech(text, voiceId)

    return new NextResponse(audioBuffer, {
      headers: {
        'Content-Type': 'audio/mpeg',
        'Content-Length': audioBuffer.length.toString(),
      },
    })
  } catch (error) {
    console.error('Text-to-speech error:', error)
    return NextResponse.json(
      { error: 'Failed to generate speech' },
      { status: 500 }
    )
  }
}
