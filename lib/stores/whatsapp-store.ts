import { create } from 'zustand'

export interface WhatsAppMessage {
  id: string
  from: string
  to: string
  body: string
  timestamp: Date
  type: 'text' | 'image' | 'audio' | 'video' | 'document'
  status: 'sent' | 'delivered' | 'read' | 'failed'
  mediaUrl?: string
  isFromUser: boolean
}

export interface WhatsAppConversation {
  id: string
  contactName: string
  contactNumber: string
  lastMessage: string
  lastMessageTime: Date
  unreadCount: number
  messages: WhatsAppMessage[]
}

interface WhatsAppStore {
  conversations: WhatsAppConversation[]
  activeConversationId: string | null
  isConnected: boolean
  
  setConversations: (conversations: WhatsAppConversation[]) => void
  addMessage: (conversationId: string, message: WhatsAppMessage) => void
  updateMessageStatus: (messageId: string, status: WhatsAppMessage['status']) => void
  setActiveConversation: (id: string | null) => void
  setConnectionStatus: (status: boolean) => void
  markAsRead: (conversationId: string) => void
}

export const useWhatsAppStore = create<WhatsAppStore>((set) => ({
  conversations: [],
  activeConversationId: null,
  isConnected: false,

  setConversations: (conversations) => set({ conversations }),
  
  addMessage: (conversationId, message) =>
    set((state) => ({
      conversations: state.conversations.map((conv) =>
        conv.id === conversationId
          ? {
              ...conv,
              messages: [...conv.messages, message],
              lastMessage: message.body,
              lastMessageTime: message.timestamp,
              unreadCount: message.isFromUser ? conv.unreadCount + 1 : conv.unreadCount,
            }
          : conv
      ),
    })),

  updateMessageStatus: (messageId, status) =>
    set((state) => ({
      conversations: state.conversations.map((conv) => ({
        ...conv,
        messages: conv.messages.map((msg) =>
          msg.id === messageId ? { ...msg, status } : msg
        ),
      })),
    })),

  setActiveConversation: (id) => set({ activeConversationId: id }),
  
  setConnectionStatus: (status) => set({ isConnected: status }),

  markAsRead: (conversationId) =>
    set((state) => ({
      conversations: state.conversations.map((conv) =>
        conv.id === conversationId ? { ...conv, unreadCount: 0 } : conv
      ),
    })),
}))
