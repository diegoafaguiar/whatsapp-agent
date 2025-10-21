import { NextRequest, NextResponse } from 'next/server';
import { elevenLabsAPI } from '@/lib/services/elevenlabs-api';

export async function POST(request: NextRequest) {
  try {
    const { text, voiceId, modelId } = await request.json();

    if (!text) {
      return NextResponse.json(
        { error: 'Text is required' },
        { status: 400 }
      );
    }

    const audioBlob = await elevenLabsAPI.textToSpeech({
      text,
      voiceId,
      modelId,
    });

    if (!audioBlob) {
      return NextResponse.json(
        { error: 'Text-to-speech conversion failed' },
        { status: 500 }
      );
    }

    const buffer = await audioBlob.arrayBuffer();

    return new NextResponse(buffer, {
      status: 200,
      headers: {
        'Content-Type': 'audio/mpeg',
        'Content-Length': buffer.byteLength.toString(),
      },
    });
  } catch (error) {
    console.error('Text-to-speech error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
