import { NextRequest, NextResponse } from 'next/server'
import { whatsappService } from '@/lib/services/whatsapp-service'

export async function POST(request: NextRequest) {
  try {
    const { to, message } = await request.json()

    if (!to || !message) {
      return NextResponse.json(
        { error: 'Missing required fields: to, message' },
        { status: 400 }
      )
    }

    const result = await whatsappService.sendMessage({
      to,
      message,
      type: 'text',
    })

    return NextResponse.json(result)
  } catch (error) {
    console.error('WhatsApp send error:', error)
    return NextResponse.json(
      { error: 'Failed to send WhatsApp message' },
      { status: 500 }
    )
  }
}
