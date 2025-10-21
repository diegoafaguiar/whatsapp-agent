'use client';

import { Sidebar } from '@/components/dashboard/sidebar';
import { Header } from '@/components/dashboard/header';
import { ConversationList } from '@/components/conversations/conversation-list';
import { ChatWindow } from '@/components/conversations/chat-window';
import { AIAssistant } from '@/components/ai/ai-assistant';
import { VoiceTranscription } from '@/components/voice/voice-transcription';
import { SettingsPanel } from '@/components/settings/settings-panel';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Card, CardContent } from '@/components/ui/card';

export default function Home() {
  return (
    <div className="flex h-screen overflow-hidden">
      <Sidebar />

      <div className="flex flex-1 flex-col overflow-hidden">
        <Header />

        <main className="flex-1 overflow-hidden p-6">
          <Tabs defaultValue="conversations" className="h-full">
            <TabsList className="grid w-full grid-cols-4">
              <TabsTrigger value="conversations">Conversations</TabsTrigger>
              <TabsTrigger value="ai-assistant">AI Assistant</TabsTrigger>
              <TabsTrigger value="voice">Voice Transcription</TabsTrigger>
              <TabsTrigger value="settings">Settings</TabsTrigger>
            </TabsList>

            <TabsContent value="conversations" className="h-[calc(100%-3rem)]">
              <div className="grid h-full grid-cols-12 gap-4">
                <Card className="col-span-4 overflow-hidden">
                  <CardContent className="h-full p-4">
                    <ConversationList />
                  </CardContent>
                </Card>

                <Card className="col-span-8 overflow-hidden">
                  <CardContent className="h-full p-0">
                    <ChatWindow />
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            <TabsContent value="ai-assistant" className="h-[calc(100%-3rem)]">
              <div className="grid h-full grid-cols-12 gap-4">
                <div className="col-span-6">
                  <Card className="h-full">
                    <CardContent className="p-4">
                      <h3 className="mb-4 text-lg font-semibold">
                        Use Case 1: AI-Powered Customer Support
                      </h3>
                      <div className="space-y-3 text-sm text-muted-foreground">
                        <p>
                          <strong>Purpose:</strong> Provide instant, intelligent
                          responses to customer inquiries using AI.
                        </p>
                        <p>
                          <strong>Features:</strong>
                        </p>
                        <ul className="ml-4 list-disc space-y-1">
                          <li>Real-time AI chat assistance</li>
                          <li>Context-aware responses</li>
                          <li>Suggested reply generation</li>
                          <li>Customizable AI personality</li>
                          <li>Integration with WhatsApp conversations</li>
                        </ul>
                        <p>
                          <strong>How it works:</strong> The AI assistant analyzes
                          customer messages and generates appropriate responses
                          based on the configured system prompt and conversation
                          context.
                        </p>
                      </div>
                    </CardContent>
                  </Card>
                </div>

                <div className="col-span-6 h-full">
                  <AIAssistant />
                </div>
              </div>
            </TabsContent>

            <TabsContent value="voice" className="h-[calc(100%-3rem)]">
              <div className="grid h-full grid-cols-12 gap-4">
                <div className="col-span-6">
                  <Card className="h-full">
                    <CardContent className="p-4">
                      <h3 className="mb-4 text-lg font-semibold">
                        Use Case 2: Voice Message Transcription
                      </h3>
                      <div className="space-y-3 text-sm text-muted-foreground">
                        <p>
                          <strong>Purpose:</strong> Convert WhatsApp voice messages
                          to text for easier processing and searchability.
                        </p>
                        <p>
                          <strong>Features:</strong>
                        </p>
                        <ul className="ml-4 list-disc space-y-1">
                          <li>Real-time voice recording</li>
                          <li>Audio file upload support</li>
                          <li>Automatic transcription</li>
                          <li>Multi-language support</li>
                          <li>Integration with ElevenLabs & OpenAI Whisper</li>
                          <li>Transcription history</li>
                        </ul>
                        <p>
                          <strong>How it works:</strong> Voice messages are
                          processed through advanced speech-to-text models,
                          converting audio to accurate text transcriptions that
                          can be searched and archived.
                        </p>
                      </div>
                    </CardContent>
                  </Card>
                </div>

                <div className="col-span-6 h-full">
                  <VoiceTranscription />
                </div>
              </div>
            </TabsContent>

            <TabsContent value="settings" className="h-[calc(100%-3rem)]">
              <div className="mx-auto max-w-4xl">
                <SettingsPanel />
              </div>
            </TabsContent>
          </Tabs>
        </main>
      </div>
    </div>
  );
}
