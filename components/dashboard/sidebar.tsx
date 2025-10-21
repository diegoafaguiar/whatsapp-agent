'use client';

import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { 
  MessageSquare, 
  Bot, 
  Mic, 
  Settings, 
  BarChart3,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';
import { useState } from 'react';

interface SidebarProps {
  className?: string;
}

export function Sidebar({ className }: SidebarProps) {
  const [collapsed, setCollapsed] = useState(false);

  const navigation = [
    { name: 'Conversations', icon: MessageSquare, href: '#conversations' },
    { name: 'AI Assistant', icon: Bot, href: '#ai-assistant' },
    { name: 'Voice Transcription', icon: Mic, href: '#voice' },
    { name: 'Analytics', icon: BarChart3, href: '#analytics' },
  ];

  return (
    <div
      className={cn(
        'flex flex-col border-r bg-background transition-all duration-300',
        collapsed ? 'w-16' : 'w-64',
        className
      )}
    >
      <div className="flex h-16 items-center justify-between border-b px-4">
        {!collapsed && (
          <h2 className="text-lg font-semibold">WhatsApp AI</h2>
        )}
        <Button
          variant="ghost"
          size="icon"
          onClick={() => setCollapsed(!collapsed)}
          className="ml-auto"
        >
          {collapsed ? (
            <ChevronRight className="h-4 w-4" />
          ) : (
            <ChevronLeft className="h-4 w-4" />
          )}
        </Button>
      </div>

      <nav className="flex-1 space-y-1 p-2">
        {navigation.map((item) => (
          <Button
            key={item.name}
            variant="ghost"
            className={cn(
              'w-full justify-start',
              collapsed && 'justify-center px-2'
            )}
            asChild
          >
            <a href={item.href}>
              <item.icon className="h-5 w-5" />
              {!collapsed && <span className="ml-3">{item.name}</span>}
            </a>
          </Button>
        ))}
      </nav>

      <Separator />

      <div className="p-2">
        <Button
          variant="ghost"
          className={cn(
            'w-full justify-start',
            collapsed && 'justify-center px-2'
          )}
          asChild
        >
          <a href="#settings">
            <Settings className="h-5 w-5" />
            {!collapsed && <span className="ml-3">Settings</span>}
          </a>
        </Button>
      </div>
    </div>
  );
}
