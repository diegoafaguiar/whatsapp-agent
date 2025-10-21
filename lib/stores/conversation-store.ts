import { create } from 'zustand';
import { WhatsAppConversation, WhatsAppMessage } from '@/types/whatsapp';

interface ConversationStore {
  conversations: WhatsAppConversation[];
  selectedConversationId: string | null;
  addConversation: (conversation: WhatsAppConversation) => void;
  updateConversation: (id: string, updates: Partial<WhatsAppConversation>) => void;
  addMessage: (conversationId: string, message: WhatsAppMessage) => void;
  selectConversation: (id: string | null) => void;
  getSelectedConversation: () => WhatsAppConversation | null;
  markAsRead: (conversationId: string) => void;
}

export const useConversationStore = create<ConversationStore>((set, get) => ({
  conversations: [],
  selectedConversationId: null,

  addConversation: (conversation) =>
    set((state) => ({
      conversations: [conversation, ...state.conversations],
    })),

  updateConversation: (id, updates) =>
    set((state) => ({
      conversations: state.conversations.map((conv) =>
        conv.id === id ? { ...conv, ...updates } : conv
      ),
    })),

  addMessage: (conversationId, message) =>
    set((state) => ({
      conversations: state.conversations.map((conv) => {
        if (conv.id === conversationId) {
          return {
            ...conv,
            messages: [...conv.messages, message],
            lastMessage: message,
            unreadCount: conv.unreadCount + 1,
          };
        }
        return conv;
      }),
    })),

  selectConversation: (id) => set({ selectedConversationId: id }),

  getSelectedConversation: () => {
    const { conversations, selectedConversationId } = get();
    return conversations.find((c) => c.id === selectedConversationId) || null;
  },

  markAsRead: (conversationId) =>
    set((state) => ({
      conversations: state.conversations.map((conv) =>
        conv.id === conversationId ? { ...conv, unreadCount: 0 } : conv
      ),
    })),
}));
