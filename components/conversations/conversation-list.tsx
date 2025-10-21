'use client';

import { useConversationStore } from '@/lib/stores/conversation-store';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Card } from '@/components/ui/card';
import { cn } from '@/lib/utils';
import { formatDistanceToNow } from '@/lib/utils/date';

export function ConversationList() {
  const { conversations, selectedConversationId, selectConversation } =
    useConversationStore();

  if (conversations.length === 0) {
    return (
      <div className="flex h-full items-center justify-center text-muted-foreground">
        No conversations yet
      </div>
    );
  }

  return (
    <div className="space-y-2">
      {conversations.map((conversation) => (
        <Card
          key={conversation.id}
          className={cn(
            'cursor-pointer p-4 transition-colors hover:bg-accent',
            selectedConversationId === conversation.id && 'bg-accent'
          )}
          onClick={() => selectConversation(conversation.id)}
        >
          <div className="flex items-start gap-3">
            <Avatar>
              <AvatarImage
                src={conversation.contact.profile_picture}
                alt={conversation.contact.name}
              />
              <AvatarFallback>
                {conversation.contact.name.substring(0, 2).toUpperCase()}
              </AvatarFallback>
            </Avatar>

            <div className="flex-1 space-y-1 overflow-hidden">
              <div className="flex items-center justify-between">
                <p className="font-medium">{conversation.contact.name}</p>
                <span className="text-xs text-muted-foreground">
                  {formatDistanceToNow(conversation.lastMessage.timestamp)}
                </span>
              </div>

              <p className="truncate text-sm text-muted-foreground">
                {conversation.lastMessage.text?.body || 'Media message'}
              </p>

              <div className="flex items-center gap-2">
                {conversation.tags.map((tag) => (
                  <Badge key={tag} variant="secondary" className="text-xs">
                    {tag}
                  </Badge>
                ))}
                {conversation.unreadCount > 0 && (
                  <Badge variant="default" className="ml-auto">
                    {conversation.unreadCount}
                  </Badge>
                )}
              </div>
            </div>
          </div>
        </Card>
      ))}
    </div>
  );
}
