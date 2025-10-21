export interface WhatsAppMessage {
  id: string;
  from: string;
  to: string;
  timestamp: number;
  type: 'text' | 'image' | 'audio' | 'video' | 'document';
  text?: {
    body: string;
  };
  image?: {
    id: string;
    mime_type: string;
    sha256: string;
    caption?: string;
  };
  audio?: {
    id: string;
    mime_type: string;
  };
  context?: {
    message_id: string;
  };
}

export interface WhatsAppContact {
  wa_id: string;
  name: string;
  profile_picture?: string;
}

export interface WhatsAppConversation {
  id: string;
  contact: WhatsAppContact;
  messages: WhatsAppMessage[];
  lastMessage: WhatsAppMessage;
  unreadCount: number;
  status: 'active' | 'archived' | 'pending';
  tags: string[];
}

export interface WhatsAppWebhookPayload {
  object: string;
  entry: Array<{
    id: string;
    changes: Array<{
      value: {
        messaging_product: string;
        metadata: {
          display_phone_number: string;
          phone_number_id: string;
        };
        contacts?: WhatsAppContact[];
        messages?: WhatsAppMessage[];
        statuses?: Array<{
          id: string;
          status: string;
          timestamp: string;
          recipient_id: string;
        }>;
      };
      field: string;
    }>;
  }>;
}

export interface SendMessageRequest {
  to: string;
  type: 'text' | 'template' | 'audio';
  text?: {
    body: string;
    preview_url?: boolean;
  };
  template?: {
    name: string;
    language: {
      code: string;
    };
  };
  audio?: {
    link: string;
  };
}
