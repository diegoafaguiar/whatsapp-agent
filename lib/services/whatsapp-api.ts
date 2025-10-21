import { SendMessageRequest, WhatsAppMessage } from '@/types/whatsapp';

const WHATSAPP_API_URL = 'https://graph.facebook.com/v18.0';

export class WhatsAppAPIService {
  private phoneNumberId: string;
  private accessToken: string;

  constructor(phoneNumberId?: string, accessToken?: string) {
    this.phoneNumberId = phoneNumberId || process.env.WHATSAPP_PHONE_NUMBER_ID || '';
    this.accessToken = accessToken || process.env.WHATSAPP_ACCESS_TOKEN || '';
  }

  async sendMessage(message: SendMessageRequest): Promise<{ success: boolean; messageId?: string; error?: string }> {
    try {
      const response = await fetch(
        `${WHATSAPP_API_URL}/${this.phoneNumberId}/messages`,
        {
          method: 'POST',
          headers: {
            'Authorization': `Bearer ${this.accessToken}`,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            messaging_product: 'whatsapp',
            recipient_type: 'individual',
            ...message,
          }),
        }
      );

      if (!response.ok) {
        const error = await response.json();
        return { success: false, error: error.error?.message || 'Failed to send message' };
      }

      const data = await response.json();
      return { success: true, messageId: data.messages?.[0]?.id };
    } catch (error) {
      console.error('Error sending WhatsApp message:', error);
      return { success: false, error: 'Network error' };
    }
  }

  async sendTextMessage(to: string, text: string): Promise<{ success: boolean; messageId?: string; error?: string }> {
    return this.sendMessage({
      to,
      type: 'text',
      text: {
        body: text,
        preview_url: false,
      },
    });
  }

  async sendAudioMessage(to: string, audioUrl: string): Promise<{ success: boolean; messageId?: string; error?: string }> {
    return this.sendMessage({
      to,
      type: 'audio',
      audio: {
        link: audioUrl,
      },
    });
  }

  async markAsRead(messageId: string): Promise<boolean> {
    try {
      const response = await fetch(
        `${WHATSAPP_API_URL}/${this.phoneNumberId}/messages`,
        {
          method: 'POST',
          headers: {
            'Authorization': `Bearer ${this.accessToken}`,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            messaging_product: 'whatsapp',
            status: 'read',
            message_id: messageId,
          }),
        }
      );

      return response.ok;
    } catch (error) {
      console.error('Error marking message as read:', error);
      return false;
    }
  }

  async getMediaUrl(mediaId: string): Promise<string | null> {
    try {
      const response = await fetch(
        `${WHATSAPP_API_URL}/${mediaId}`,
        {
          headers: {
            'Authorization': `Bearer ${this.accessToken}`,
          },
        }
      );

      if (!response.ok) return null;

      const data = await response.json();
      return data.url;
    } catch (error) {
      console.error('Error getting media URL:', error);
      return null;
    }
  }

  async downloadMedia(mediaUrl: string): Promise<Blob | null> {
    try {
      const response = await fetch(mediaUrl, {
        headers: {
          'Authorization': `Bearer ${this.accessToken}`,
        },
      });

      if (!response.ok) return null;

      return await response.blob();
    } catch (error) {
      console.error('Error downloading media:', error);
      return null;
    }
  }
}

export const whatsappAPI = new WhatsAppAPIService();
