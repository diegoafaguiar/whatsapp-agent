'use client';

import { useState, useRef, useEffect } from 'react';
import { useConversationStore } from '@/lib/stores/conversation-store';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Card } from '@/components/ui/card';
import { Send, Paperclip } from 'lucide-react';
import { cn } from '@/lib/utils';

export function ChatWindow() {
  const [message, setMessage] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const conversation = useConversationStore((state) =>
    state.getSelectedConversation()
  );

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [conversation?.messages]);

  const handleSendMessage = async () => {
    if (!message.trim() || !conversation) return;

    try {
      const response = await fetch('/api/whatsapp/send', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          to: conversation.contact.wa_id,
          type: 'text',
          text: { body: message },
        }),
      });

      if (response.ok) {
        setMessage('');
        // In a real app, you'd update the conversation store with the sent message
      }
    } catch (error) {
      console.error('Failed to send message:', error);
    }
  };

  if (!conversation) {
    return (
      <div className="flex h-full items-center justify-center text-muted-foreground">
        Select a conversation to start chatting
      </div>
    );
  }

  return (
    <div className="flex h-full flex-col">
      {/* Header */}
      <div className="flex items-center gap-3 border-b p-4">
        <Avatar>
          <AvatarImage
            src={conversation.contact.profile_picture}
            alt={conversation.contact.name}
          />
          <AvatarFallback>
            {conversation.contact.name.substring(0, 2).toUpperCase()}
          </AvatarFallback>
        </Avatar>
        <div>
          <p className="font-medium">{conversation.contact.name}</p>
          <p className="text-sm text-muted-foreground">
            {conversation.contact.wa_id}
          </p>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 space-y-4 overflow-y-auto p-4">
        {conversation.messages.map((msg) => {
          const isOutgoing = msg.from !== conversation.contact.wa_id;

          return (
            <div
              key={msg.id}
              className={cn(
                'flex',
                isOutgoing ? 'justify-end' : 'justify-start'
              )}
            >
              <Card
                className={cn(
                  'max-w-[70%] p-3',
                  isOutgoing
                    ? 'bg-primary text-primary-foreground'
                    : 'bg-muted'
                )}
              >
                <p className="text-sm">{msg.text?.body}</p>
                <p
                  className={cn(
                    'mt-1 text-xs',
                    isOutgoing
                      ? 'text-primary-foreground/70'
                      : 'text-muted-foreground'
                  )}
                >
                  {new Date(msg.timestamp * 1000).toLocaleTimeString()}
                </p>
              </Card>
            </div>
          );
        })}
        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <div className="border-t p-4">
        <div className="flex gap-2">
          <Button variant="ghost" size="icon">
            <Paperclip className="h-5 w-5" />
          </Button>
          <Input
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
            placeholder="Type a message..."
            className="flex-1"
          />
          <Button onClick={handleSendMessage} size="icon">
            <Send className="h-5 w-5" />
          </Button>
        </div>
      </div>
    </div>
  );
}
