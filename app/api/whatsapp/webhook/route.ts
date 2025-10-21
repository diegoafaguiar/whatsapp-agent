import { NextRequest, NextResponse } from 'next/server';
import { WhatsAppWebhookPayload } from '@/types/whatsapp';

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams;
  const mode = searchParams.get('hub.mode');
  const token = searchParams.get('hub.verify_token');
  const challenge = searchParams.get('hub.challenge');

  const verifyToken = process.env.WHATSAPP_WEBHOOK_VERIFY_TOKEN;

  if (mode === 'subscribe' && token === verifyToken) {
    console.log('Webhook verified successfully');
    return new NextResponse(challenge, { status: 200 });
  }

  return NextResponse.json({ error: 'Verification failed' }, { status: 403 });
}

export async function POST(request: NextRequest) {
  try {
    const body: WhatsAppWebhookPayload = await request.json();

    // Verify webhook signature in production
    // const signature = request.headers.get('x-hub-signature-256');

    if (body.object !== 'whatsapp_business_account') {
      return NextResponse.json({ error: 'Invalid object type' }, { status: 400 });
    }

    for (const entry of body.entry) {
      for (const change of entry.changes) {
        if (change.field === 'messages') {
          const { messages, contacts } = change.value;

          if (messages && messages.length > 0) {
            // Process incoming messages
            for (const message of messages) {
              console.log('Received message:', message);
              
              // Here you would:
              // 1. Store the message in your database
              // 2. Trigger AI processing if enabled
              // 3. Send auto-responses if configured
              // 4. Update conversation state
              
              // For now, we'll just log it
              // In a real implementation, you'd use a message queue or webhook handler
            }
          }
        }
      }
    }

    return NextResponse.json({ success: true }, { status: 200 });
  } catch (error) {
    console.error('Webhook error:', error);
    return NextResponse.json({ error: 'Webhook processing failed' }, { status: 500 });
  }
}
