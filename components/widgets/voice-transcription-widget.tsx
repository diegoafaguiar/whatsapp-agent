'use client'

import { useState } from 'react'
import { Mic, Volume2, FileAudio, Download } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { ScrollArea } from '@/components/ui/scroll-area'
import type { DashboardWidget } from '@/lib/stores/dashboard-config'

interface VoiceTranscriptionWidgetProps {
  widget: DashboardWidget
}

interface Transcription {
  id: string
  text: string
  timestamp: Date
  audioUrl?: string
}

export function VoiceTranscriptionWidget({ widget }: VoiceTranscriptionWidgetProps) {
  const [transcriptions, setTranscriptions] = useState<Transcription[]>([])
  const [textToConvert, setTextToConvert] = useState('')
  const [isProcessing, setIsProcessing] = useState(false)

  const handleTextToSpeech = async () => {
    if (!textToConvert.trim()) return

    setIsProcessing(true)
    try {
      const response = await fetch('/api/voice/text-to-speech', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text: textToConvert }),
      })

      if (response.ok) {
        const blob = await response.blob()
        const url = URL.createObjectURL(blob)
        
        setTranscriptions((prev) => [
          {
            id: Date.now().toString(),
            text: textToConvert,
            timestamp: new Date(),
            audioUrl: url,
          },
          ...prev,
        ])
        
        setTextToConvert('')
      }
    } catch (error) {
      console.error('Text-to-speech failed:', error)
    } finally {
      setIsProcessing(false)
    }
  }

  return (
    <Card className="col-span-3">
      <CardHeader className="bg-gradient-to-r from-green-500 to-teal-500 text-white">
        <CardTitle className="flex items-center gap-2">
          <Mic className="h-5 w-5" />
          Voice & Transcription
        </CardTitle>
      </CardHeader>
      <CardContent className="p-6">
        <div className="grid md:grid-cols-2 gap-6">
          {/* Text to Speech */}
          <div className="space-y-4">
            <h3 className="font-semibold flex items-center gap-2">
              <Volume2 className="h-4 w-4" />
              Text to Speech
            </h3>
            <textarea
              className="w-full min-h-[100px] p-3 border rounded-md resize-none"
              placeholder="Enter text to convert to speech..."
              value={textToConvert}
              onChange={(e) => setTextToConvert(e.target.value)}
            />
            <Button
              onClick={handleTextToSpeech}
              disabled={isProcessing || !textToConvert.trim()}
              className="w-full"
            >
              {isProcessing ? 'Processing...' : 'Convert to Speech'}
            </Button>
          </div>

          {/* Transcription History */}
          <div className="space-y-4">
            <h3 className="font-semibold flex items-center gap-2">
              <FileAudio className="h-4 w-4" />
              Recent Transcriptions
            </h3>
            <ScrollArea className="h-[200px] border rounded-md p-4">
              {transcriptions.length === 0 ? (
                <p className="text-sm text-muted-foreground text-center py-8">
                  No transcriptions yet
                </p>
              ) : (
                <div className="space-y-3">
                  {transcriptions.map((transcription) => (
                    <div
                      key={transcription.id}
                      className="p-3 bg-muted rounded-lg space-y-2"
                    >
                      <p className="text-sm">{transcription.text}</p>
                      <div className="flex items-center justify-between">
                        <span className="text-xs text-muted-foreground">
                          {transcription.timestamp.toLocaleTimeString()}
                        </span>
                        {transcription.audioUrl && (
                          <div className="flex gap-2">
                            <audio
                              src={transcription.audioUrl}
                              controls
                              className="h-8"
                            />
                            <Button
                              variant="ghost"
                              size="icon"
                              className="h-8 w-8"
                              onClick={() => {
                                const a = document.createElement('a')
                                a.href = transcription.audioUrl!
                                a.download = `speech-${transcription.id}.mp3`
                                a.click()
                              }}
                            >
                              <Download className="h-4 w-4" />
                            </Button>
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </ScrollArea>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
