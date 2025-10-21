import { ElevenLabsClient } from 'elevenlabs'

/**
 * ElevenLabs Voice Service
 * Handles text-to-speech and speech-to-text operations
 */
export const elevenLabsService = {
  client: null as ElevenLabsClient | null,

  /**
   * Initialize the ElevenLabs client
   */
  initialize() {
    if (!this.client && process.env.ELEVENLABS_API_KEY) {
      this.client = new ElevenLabsClient({
        apiKey: process.env.ELEVENLABS_API_KEY,
      })
    }
    return this.client
  },

  /**
   * Convert text to speech
   */
  async textToSpeech(text: string, voiceId?: string): Promise<Buffer> {
    const client = this.initialize()
    
    if (!client) {
      throw new Error('ElevenLabs API key not configured')
    }

    try {
      const audio = await client.generate({
        voice: voiceId || process.env.ELEVENLABS_VOICE_ID || 'EXAVITQu4vr4xnSDxMaL',
        text,
        model_id: 'eleven_multilingual_v2',
      })

      const chunks: Buffer[] = []
      for await (const chunk of audio) {
        chunks.push(chunk)
      }

      return Buffer.concat(chunks)
    } catch (error) {
      console.error('Text-to-speech failed:', error)
      throw error
    }
  },

  /**
   * Transcribe audio to text (using WhatsApp audio)
   * Note: This would typically use a speech-to-text service
   */
  async transcribeAudio(audioBuffer: Buffer): Promise<string> {
    // ElevenLabs doesn't provide STT, so this is a placeholder
    // In production, integrate with OpenAI Whisper or similar
    console.log('Audio transcription requested, buffer size:', audioBuffer.length)
    
    // Placeholder implementation
    return '[Audio transcription would be generated here using Whisper or similar service]'
  },

  /**
   * Get available voices
   */
  async getVoices() {
    const client = this.initialize()
    
    if (!client) {
      throw new Error('ElevenLabs API key not configured')
    }

    try {
      const voices = await client.voices.getAll()
      return voices.voices
    } catch (error) {
      console.error('Failed to fetch voices:', error)
      throw error
    }
  },
}
