'use client';

import { useState, useRef } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { Mic, Square, Upload, Volume2, Loader2 } from 'lucide-react';
import { useConfigStore } from '@/lib/stores/config-store';

interface Transcription {
  id: string;
  text: string;
  language: string;
  duration: number;
  timestamp: Date;
}

export function VoiceTranscription() {
  const [isRecording, setIsRecording] = useState(false);
  const [isTranscribing, setIsTranscribing] = useState(false);
  const [transcriptions, setTranscriptions] = useState<Transcription[]>([]);
  const [audioUrl, setAudioUrl] = useState<string | null>(null);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const chunksRef = useRef<Blob[]>([]);
  const config = useConfigStore((state) => state.config);

  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const mediaRecorder = new MediaRecorder(stream);
      mediaRecorderRef.current = mediaRecorder;
      chunksRef.current = [];

      mediaRecorder.ondataavailable = (e) => {
        if (e.data.size > 0) {
          chunksRef.current.push(e.data);
        }
      };

      mediaRecorder.onstop = async () => {
        const audioBlob = new Blob(chunksRef.current, { type: 'audio/webm' });
        const url = URL.createObjectURL(audioBlob);
        setAudioUrl(url);
        await transcribeAudio(audioBlob);
        stream.getTracks().forEach((track) => track.stop());
      };

      mediaRecorder.start();
      setIsRecording(true);
    } catch (error) {
      console.error('Error starting recording:', error);
      alert('Failed to access microphone');
    }
  };

  const stopRecording = () => {
    if (mediaRecorderRef.current && isRecording) {
      mediaRecorderRef.current.stop();
      setIsRecording(false);
    }
  };

  const handleFileUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    const url = URL.createObjectURL(file);
    setAudioUrl(url);
    await transcribeAudio(file);
  };

  const transcribeAudio = async (audioBlob: Blob) => {
    setIsTranscribing(true);

    try {
      const formData = new FormData();
      formData.append('audio', audioBlob);

      const response = await fetch('/api/ai/transcribe', {
        method: 'POST',
        body: formData,
      });

      if (!response.ok) {
        throw new Error('Transcription failed');
      }

      const result = await response.json();

      const newTranscription: Transcription = {
        id: Date.now().toString(),
        text: result.text,
        language: result.language,
        duration: result.duration,
        timestamp: new Date(),
      };

      setTranscriptions((prev) => [newTranscription, ...prev]);
    } catch (error) {
      console.error('Transcription error:', error);
      alert('Failed to transcribe audio');
    } finally {
      setIsTranscribing(false);
    }
  };

  const playAudio = () => {
    if (audioUrl) {
      const audio = new Audio(audioUrl);
      audio.play();
    }
  };

  return (
    <Card className="flex h-full flex-col">
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="flex items-center gap-2">
              <Mic className="h-5 w-5" />
              Voice Message Transcription
            </CardTitle>
            <CardDescription>
              Transcribe WhatsApp voice messages to text
            </CardDescription>
          </div>
          <Badge variant={config.features.voiceTranscription.enabled ? 'default' : 'secondary'}>
            {config.features.voiceTranscription.enabled ? 'Enabled' : 'Disabled'}
          </Badge>
        </div>
      </CardHeader>

      <CardContent className="flex flex-1 flex-col gap-4 overflow-hidden">
        {/* Recording Controls */}
        <div className="flex items-center gap-2">
          {!isRecording ? (
            <Button
              onClick={startRecording}
              variant="default"
              className="flex-1"
              disabled={isTranscribing}
            >
              <Mic className="mr-2 h-4 w-4" />
              Start Recording
            </Button>
          ) : (
            <Button
              onClick={stopRecording}
              variant="destructive"
              className="flex-1 animate-pulse"
            >
              <Square className="mr-2 h-4 w-4" />
              Stop Recording
            </Button>
          )}

          <Button variant="outline" asChild disabled={isTranscribing}>
            <label className="cursor-pointer">
              <Upload className="mr-2 h-4 w-4" />
              Upload Audio
              <input
                type="file"
                accept="audio/*"
                className="hidden"
                onChange={handleFileUpload}
              />
            </label>
          </Button>
        </div>

        {/* Current Audio */}
        {audioUrl && (
          <Card className="p-4">
            <div className="flex items-center justify-between">
              <p className="text-sm font-medium">Current Recording</p>
              <Button variant="ghost" size="sm" onClick={playAudio}>
                <Volume2 className="mr-2 h-4 w-4" />
                Play
              </Button>
            </div>
          </Card>
        )}

        {/* Transcribing Indicator */}
        {isTranscribing && (
          <Card className="border-primary bg-primary/5 p-4">
            <div className="flex items-center gap-3">
              <Loader2 className="h-4 w-4 animate-spin text-primary" />
              <p className="text-sm font-medium text-primary">
                Transcribing audio...
              </p>
            </div>
          </Card>
        )}

        <Separator />

        {/* Transcriptions List */}
        <div className="flex-1 space-y-3 overflow-y-auto">
          <h3 className="text-sm font-medium">Recent Transcriptions</h3>

          {transcriptions.length === 0 && !isTranscribing && (
            <div className="flex h-full items-center justify-center text-muted-foreground">
              <div className="text-center">
                <Mic className="mx-auto mb-2 h-12 w-12 opacity-50" />
                <p>No transcriptions yet</p>
                <p className="text-xs">Record or upload audio to get started</p>
              </div>
            </div>
          )}

          {transcriptions.map((transcription) => (
            <Card key={transcription.id} className="p-4">
              <div className="space-y-2">
                <div className="flex items-start justify-between gap-2">
                  <Badge variant="outline" className="text-xs">
                    {transcription.language.toUpperCase()}
                  </Badge>
                  <span className="text-xs text-muted-foreground">
                    {transcription.timestamp.toLocaleTimeString()}
                  </span>
                </div>
                <p className="text-sm">{transcription.text}</p>
                <p className="text-xs text-muted-foreground">
                  Duration: {transcription.duration.toFixed(1)}s
                </p>
              </div>
            </Card>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
