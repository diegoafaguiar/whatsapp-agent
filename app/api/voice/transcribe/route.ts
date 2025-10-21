import { NextRequest, NextResponse } from 'next/server'
import { elevenLabsService } from '@/lib/services/elevenlabs-service'

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData()
    const audioFile = formData.get('audio') as File

    if (!audioFile) {
      return NextResponse.json(
        { error: 'Missing audio file' },
        { status: 400 }
      )
    }

    const audioBuffer = Buffer.from(await audioFile.arrayBuffer())
    const transcription = await elevenLabsService.transcribeAudio(audioBuffer)

    return NextResponse.json({ transcription })
  } catch (error) {
    console.error('Transcription error:', error)
    return NextResponse.json(
      { error: 'Failed to transcribe audio' },
      { status: 500 }
    )
  }
}
