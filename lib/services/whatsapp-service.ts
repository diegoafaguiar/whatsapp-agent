import axios from 'axios'

export interface SendMessageParams {
  to: string
  message: string
  type?: 'text' | 'template'
}

export interface WhatsAppWebhookPayload {
  object: string
  entry: Array<{
    id: string
    changes: Array<{
      value: {
        messaging_product: string
        metadata: {
          display_phone_number: string
          phone_number_id: string
        }
        contacts?: Array<{
          profile: { name: string }
          wa_id: string
        }>
        messages?: Array<{
          from: string
          id: string
          timestamp: string
          type: string
          text?: { body: string }
          image?: { id: string; mime_type: string }
          audio?: { id: string; mime_type: string }
        }>
        statuses?: Array<{
          id: string
          status: string
          timestamp: string
        }>
      }
      field: string
    }>
  }>
}

/**
 * WhatsApp Business API Service
 * Handles communication with Meta's WhatsApp Cloud API
 */
export const whatsappService = {
  /**
   * Send a text message via WhatsApp
   */
  async sendMessage({ to, message, type = 'text' }: SendMessageParams) {
    const apiToken = process.env.WHATSAPP_API_TOKEN
    const phoneNumberId = process.env.WHATSAPP_PHONE_NUMBER_ID

    if (!apiToken || !phoneNumberId) {
      throw new Error('WhatsApp API credentials not configured')
    }

    try {
      const response = await axios.post(
        `https://graph.facebook.com/v18.0/${phoneNumberId}/messages`,
        {
          messaging_product: 'whatsapp',
          to,
          type,
          text: {
            body: message,
          },
        },
        {
          headers: {
            Authorization: `Bearer ${apiToken}`,
            'Content-Type': 'application/json',
          },
        }
      )

      return response.data
    } catch (error) {
      console.error('Failed to send WhatsApp message:', error)
      throw error
    }
  },

  /**
   * Download media from WhatsApp
   */
  async downloadMedia(mediaId: string): Promise<Buffer> {
    const apiToken = process.env.WHATSAPP_API_TOKEN

    if (!apiToken) {
      throw new Error('WhatsApp API token not configured')
    }

    try {
      // First, get the media URL
      const urlResponse = await axios.get(
        `https://graph.facebook.com/v18.0/${mediaId}`,
        {
          headers: {
            Authorization: `Bearer ${apiToken}`,
          },
        }
      )

      const mediaUrl = urlResponse.data.url

      // Then download the media
      const mediaResponse = await axios.get(mediaUrl, {
        headers: {
          Authorization: `Bearer ${apiToken}`,
        },
        responseType: 'arraybuffer',
      })

      return Buffer.from(mediaResponse.data)
    } catch (error) {
      console.error('Failed to download media:', error)
      throw error
    }
  },

  /**
   * Mark a message as read
   */
  async markAsRead(messageId: string) {
    const apiToken = process.env.WHATSAPP_API_TOKEN
    const phoneNumberId = process.env.WHATSAPP_PHONE_NUMBER_ID

    if (!apiToken || !phoneNumberId) {
      throw new Error('WhatsApp API credentials not configured')
    }

    try {
      await axios.post(
        `https://graph.facebook.com/v18.0/${phoneNumberId}/messages`,
        {
          messaging_product: 'whatsapp',
          status: 'read',
          message_id: messageId,
        },
        {
          headers: {
            Authorization: `Bearer ${apiToken}`,
            'Content-Type': 'application/json',
          },
        }
      )
    } catch (error) {
      console.error('Failed to mark message as read:', error)
      throw error
    }
  },
}
