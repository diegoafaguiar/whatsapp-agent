'use client'

import { useEffect, useState } from 'react'
import { Send, Loader2 } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { ScrollArea } from '@/components/ui/scroll-area'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { useWhatsAppStore } from '@/lib/stores/whatsapp-store'
import type { DashboardWidget } from '@/lib/stores/dashboard-config'

interface ConversationsWidgetProps {
  widget: DashboardWidget
}

export function ConversationsWidget({ widget }: ConversationsWidgetProps) {
  const { conversations, activeConversationId, setActiveConversation, addMessage } = useWhatsAppStore()
  const [messageInput, setMessageInput] = useState('')
  const [isSending, setIsSending] = useState(false)

  const activeConversation = conversations.find(c => c.id === activeConversationId)

  const handleSendMessage = async () => {
    if (!messageInput.trim() || !activeConversationId) return

    setIsSending(true)
    try {
      const newMessage = {
        id: Date.now().toString(),
        from: 'me',
        to: activeConversation?.contactNumber || '',
        body: messageInput,
        timestamp: new Date(),
        type: 'text' as const,
        status: 'sent' as const,
        isFromUser: false,
      }

      addMessage(activeConversationId, newMessage)
      
      // Call API to send message
      await fetch('/api/whatsapp/send', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          to: activeConversation?.contactNumber,
          message: messageInput,
        }),
      })

      setMessageInput('')
    } catch (error) {
      console.error('Failed to send message:', error)
    } finally {
      setIsSending(false)
    }
  }

  return (
    <Card className="col-span-2 h-[600px] flex flex-col">
      <CardHeader>
        <CardTitle>WhatsApp Conversations</CardTitle>
      </CardHeader>
      <CardContent className="flex-1 flex gap-4 p-4 overflow-hidden">
        {/* Conversations List */}
        <div className="w-1/3 border-r pr-4">
          <ScrollArea className="h-full">
            {conversations.length === 0 ? (
              <p className="text-sm text-muted-foreground text-center py-8">
                No conversations yet
              </p>
            ) : (
              <div className="space-y-2">
                {conversations.map((conv) => (
                  <button
                    key={conv.id}
                    onClick={() => setActiveConversation(conv.id)}
                    className={`w-full text-left p-3 rounded-lg hover:bg-accent transition-colors ${
                      activeConversationId === conv.id ? 'bg-accent' : ''
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      <Avatar>
                        <AvatarFallback>
                          {conv.contactName.charAt(0).toUpperCase()}
                        </AvatarFallback>
                      </Avatar>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between">
                          <p className="font-semibold truncate">{conv.contactName}</p>
                          {conv.unreadCount > 0 && (
                            <span className="bg-primary text-primary-foreground text-xs rounded-full px-2 py-0.5">
                              {conv.unreadCount}
                            </span>
                          )}
                        </div>
                        <p className="text-sm text-muted-foreground truncate">
                          {conv.lastMessage}
                        </p>
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            )}
          </ScrollArea>
        </div>

        {/* Chat Area */}
        <div className="flex-1 flex flex-col">
          {activeConversation ? (
            <>
              <div className="pb-4 border-b mb-4">
                <h3 className="font-semibold">{activeConversation.contactName}</h3>
                <p className="text-sm text-muted-foreground">
                  {activeConversation.contactNumber}
                </p>
              </div>

              <ScrollArea className="flex-1 mb-4">
                <div className="space-y-4 pr-4">
                  {activeConversation.messages.map((msg) => (
                    <div
                      key={msg.id}
                      className={`flex ${msg.isFromUser ? 'justify-start' : 'justify-end'}`}
                    >
                      <div
                        className={`max-w-[70%] rounded-lg p-3 ${
                          msg.isFromUser
                            ? 'bg-muted'
                            : 'bg-primary text-primary-foreground'
                        }`}
                      >
                        <p className="text-sm">{msg.body}</p>
                        <p className="text-xs opacity-70 mt-1">
                          {new Date(msg.timestamp).toLocaleTimeString()}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </ScrollArea>

              <div className="flex gap-2">
                <Input
                  placeholder="Type a message..."
                  value={messageInput}
                  onChange={(e) => setMessageInput(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                  disabled={isSending}
                />
                <Button onClick={handleSendMessage} disabled={isSending} size="icon">
                  {isSending ? (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  ) : (
                    <Send className="h-4 w-4" />
                  )}
                </Button>
              </div>
            </>
          ) : (
            <div className="flex-1 flex items-center justify-center text-muted-foreground">
              Select a conversation to start messaging
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  )
}
