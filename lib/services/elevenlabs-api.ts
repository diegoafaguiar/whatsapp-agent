export interface TranscriptionResult {
  text: string;
  language: string;
  duration: number;
}

export interface TextToSpeechRequest {
  text: string;
  voiceId?: string;
  modelId?: string;
}

export class ElevenLabsAPIService {
  private apiKey: string;
  private baseUrl = 'https://api.elevenlabs.io/v1';

  constructor(apiKey?: string) {
    this.apiKey = apiKey || process.env.ELEVENLABS_API_KEY || '';
  }

  async transcribeAudio(audioBlob: Blob): Promise<TranscriptionResult | null> {
    try {
      // Note: ElevenLabs focuses on TTS, for transcription we'd typically use Whisper or similar
      // This is a placeholder for the architecture
      // In production, you'd integrate with OpenAI's Whisper API or similar
      const formData = new FormData();
      formData.append('file', audioBlob);
      formData.append('model', 'whisper-1');

      const response = await fetch('https://api.openai.com/v1/audio/transcriptions', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${process.env.OPENAI_API_KEY}`,
        },
        body: formData,
      });

      if (!response.ok) return null;

      const data = await response.json();
      return {
        text: data.text,
        language: data.language || 'en',
        duration: data.duration || 0,
      };
    } catch (error) {
      console.error('Error transcribing audio:', error);
      return null;
    }
  }

  async textToSpeech(request: TextToSpeechRequest): Promise<Blob | null> {
    try {
      const voiceId = request.voiceId || 'EXAVITQu4vr4xnSDxMaL'; // Default voice
      const response = await fetch(
        `${this.baseUrl}/text-to-speech/${voiceId}`,
        {
          method: 'POST',
          headers: {
            'Accept': 'audio/mpeg',
            'Content-Type': 'application/json',
            'xi-api-key': this.apiKey,
          },
          body: JSON.stringify({
            text: request.text,
            model_id: request.modelId || 'eleven_monolingual_v1',
            voice_settings: {
              stability: 0.5,
              similarity_boost: 0.5,
            },
          }),
        }
      );

      if (!response.ok) return null;

      return await response.blob();
    } catch (error) {
      console.error('Error converting text to speech:', error);
      return null;
    }
  }

  async getVoices(): Promise<any[] | null> {
    try {
      const response = await fetch(`${this.baseUrl}/voices`, {
        headers: {
          'xi-api-key': this.apiKey,
        },
      });

      if (!response.ok) return null;

      const data = await response.json();
      return data.voices;
    } catch (error) {
      console.error('Error fetching voices:', error);
      return null;
    }
  }
}

export const elevenLabsAPI = new ElevenLabsAPIService();
