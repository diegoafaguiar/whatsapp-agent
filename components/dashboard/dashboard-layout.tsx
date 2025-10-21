'use client'

import { useDashboardConfig } from '@/lib/stores/dashboard-config'
import { DashboardHeader } from './dashboard-header'
import { ConversationsWidget } from '../widgets/conversations-widget'
import { AIAssistantWidget } from '../widgets/ai-assistant-widget'
import { VoiceTranscriptionWidget } from '../widgets/voice-transcription-widget'

export function DashboardLayout() {
  const { config } = useDashboardConfig()

  const renderWidget = (widget: any) => {
    if (!widget.visible) return null

    switch (widget.type) {
      case 'conversations':
        return <ConversationsWidget key={widget.id} widget={widget} />
      case 'ai-assistant':
        return <AIAssistantWidget key={widget.id} widget={widget} />
      case 'voice-transcription':
        return <VoiceTranscriptionWidget key={widget.id} widget={widget} />
      default:
        return null
    }
  }

  return (
    <div className="min-h-screen bg-background">
      <DashboardHeader />
      
      <main className="container mx-auto p-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {config.widgets.map(renderWidget)}
        </div>
      </main>
    </div>
  )
}
