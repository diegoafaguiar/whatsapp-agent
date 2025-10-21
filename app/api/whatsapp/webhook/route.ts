import { NextRequest, NextResponse } from 'next/server'
import type { WhatsAppWebhookPayload } from '@/lib/services/whatsapp-service'

/**
 * Webhook verification for WhatsApp
 * Meta requires this for webhook setup
 */
export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams
  const mode = searchParams.get('hub.mode')
  const token = searchParams.get('hub.verify_token')
  const challenge = searchParams.get('hub.challenge')

  const verifyToken = process.env.WHATSAPP_WEBHOOK_VERIFY_TOKEN

  if (mode === 'subscribe' && token === verifyToken) {
    console.log('Webhook verified')
    return new NextResponse(challenge, { status: 200 })
  }

  return NextResponse.json({ error: 'Forbidden' }, { status: 403 })
}

/**
 * Handle incoming WhatsApp messages
 */
export async function POST(request: NextRequest) {
  try {
    const body: WhatsAppWebhookPayload = await request.json()

    // Process webhook payload
    if (body.object === 'whatsapp_business_account') {
      for (const entry of body.entry) {
        for (const change of entry.changes) {
          if (change.field === 'messages') {
            const { messages, contacts } = change.value

            // Process incoming messages
            if (messages) {
              for (const message of messages) {
                console.log('Received message:', {
                  from: message.from,
                  type: message.type,
                  text: message.text?.body,
                })

                // Here you would typically:
                // 1. Store the message in your database
                // 2. Trigger AI response if auto-reply is enabled
                // 3. Send webhook to connected clients via WebSocket
                
                // Example: Auto-reply with AI (if enabled)
                // You can implement this based on your use case
              }
            }

            // Process message statuses
            if (change.value.statuses) {
              for (const status of change.value.statuses) {
                console.log('Message status update:', {
                  id: status.id,
                  status: status.status,
                })
                
                // Update message status in your database
              }
            }
          }
        }
      }
    }

    return NextResponse.json({ status: 'ok' })
  } catch (error) {
    console.error('Webhook processing error:', error)
    return NextResponse.json(
      { error: 'Webhook processing failed' },
      { status: 500 }
    )
  }
}
