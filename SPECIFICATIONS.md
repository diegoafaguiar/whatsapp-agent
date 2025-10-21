# WhatsApp AI Dashboard - Technical Specifications

## Overview

This document provides detailed technical specifications for the WhatsApp AI Dashboard application, a highly configurable system for managing WhatsApp Business conversations with integrated AI and voice capabilities.

## System Architecture

### High-Level Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                         Browser                              │
│  ┌──────────────────────────────────────────────────────┐  │
│  │              Next.js 15 Frontend                      │  │
│  │  ┌──────────┐  ┌──────────┐  ┌──────────────────┐  │  │
│  │  │Dashboard │  │ Widgets  │  │  Zustand Stores  │  │  │
│  │  │ Layout   │  │          │  │                  │  │  │
│  │  └──────────┘  └──────────┘  └──────────────────┘  │  │
│  └──────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────┘
                            │
                            ▼ HTTPS
┌─────────────────────────────────────────────────────────────┐
│                    Next.js 15 Backend                        │
│  ┌──────────────────────────────────────────────────────┐  │
│  │                   API Routes                          │  │
│  │  ┌─────────┐  ┌─────────┐  ┌──────────────────┐    │  │
│  │  │WhatsApp │  │   AI    │  │     Voice        │    │  │
│  │  │  APIs   │  │  APIs   │  │     APIs         │    │  │
│  │  └─────────┘  └─────────┘  └──────────────────┘    │  │
│  └──────────────────────────────────────────────────────┘  │
│  ┌──────────────────────────────────────────────────────┐  │
│  │                Service Layer                          │  │
│  │  ┌─────────┐  ┌─────────┐  ┌──────────────────┐    │  │
│  │  │WhatsApp │  │   AI    │  │   ElevenLabs     │    │  │
│  │  │Service  │  │Service  │  │    Service       │    │  │
│  │  └─────────┘  └─────────┘  └──────────────────┘    │  │
│  └──────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────┘
                            │
                            ▼ HTTPS
┌─────────────────────────────────────────────────────────────┐
│                   External Services                          │
│  ┌──────────┐  ┌──────────┐  ┌──────────────────────┐     │
│  │   Meta   │  │ OpenAI   │  │    ElevenLabs        │     │
│  │WhatsApp  │  │   API    │  │       API            │     │
│  │   API    │  │          │  │                      │     │
│  └──────────┘  └──────────┘  └──────────────────────┘     │
└─────────────────────────────────────────────────────────────┘
```

## Technology Stack

### Frontend

| Technology | Version | Purpose |
|------------|---------|---------|
| Next.js | 15.0.0 | React framework with App Router |
| React | 18.3.1 | UI library (functional components only) |
| TypeScript | 5.2.2 | Type safety and developer experience |
| Tailwind CSS | 3.3.5 | Utility-first CSS framework |
| shadcn/ui | Latest | Pre-built accessible components |
| Radix UI | Latest | Unstyled accessible primitives |
| Zustand | 4.4.7 | Lightweight state management |
| AI SDK | 3.3.0 | Vercel AI SDK for streaming |
| Lucide React | 0.292.0 | Icon library |

### Backend

| Technology | Version | Purpose |
|------------|---------|---------|
| Next.js API Routes | 15.0.0 | Serverless API endpoints |
| Edge Runtime | - | Fast, globally distributed functions |
| Axios | 1.6.2 | HTTP client for external APIs |

### External Services

| Service | Purpose | Documentation |
|---------|---------|---------------|
| Meta WhatsApp Cloud API | WhatsApp messaging | [Link](https://developers.facebook.com/docs/whatsapp/cloud-api) |
| OpenAI API | AI chat and analysis | [Link](https://platform.openai.com/docs) |
| ElevenLabs API | Text-to-speech | [Link](https://elevenlabs.io/docs) |

## Data Models

### Dashboard Configuration

```typescript
interface DashboardConfig {
  widgets: DashboardWidget[]
  theme: 'light' | 'dark'
  layout: 'grid' | 'flex'
  aiProvider: 'openai' | 'anthropic'
  voiceEnabled: boolean
}

interface DashboardWidget {
  id: string
  type: 'conversations' | 'analytics' | 'ai-assistant' | 'voice-transcription'
  position: { x: number; y: number }
  size: { width: number; height: number }
  visible: boolean
  config?: Record<string, any>
}
```

### WhatsApp Models

```typescript
interface WhatsAppMessage {
  id: string
  from: string
  to: string
  body: string
  timestamp: Date
  type: 'text' | 'image' | 'audio' | 'video' | 'document'
  status: 'sent' | 'delivered' | 'read' | 'failed'
  mediaUrl?: string
  isFromUser: boolean
}

interface WhatsAppConversation {
  id: string
  contactName: string
  contactNumber: string
  lastMessage: string
  lastMessageTime: Date
  unreadCount: number
  messages: WhatsAppMessage[]
}
```

## API Specifications

### WhatsApp API Endpoints

#### Send Message

**Endpoint**: `POST /api/whatsapp/send`

**Request**:
```json
{
  "to": "+1234567890",
  "message": "Hello, how can I help you?"
}
```

**Response**:
```json
{
  "messages": [{
    "id": "wamid.XXX"
  }]
}
```

**Errors**:
- `400`: Missing required fields
- `500`: WhatsApp API error

#### Webhook (Verification)

**Endpoint**: `GET /api/whatsapp/webhook`

**Query Parameters**:
- `hub.mode`: "subscribe"
- `hub.verify_token`: Verification token
- `hub.challenge`: Challenge string

**Response**: Returns challenge string

#### Webhook (Message Reception)

**Endpoint**: `POST /api/whatsapp/webhook`

**Request Body**: WhatsApp webhook payload (see Meta documentation)

**Response**: `{ "status": "ok" }`

### AI API Endpoints

#### Chat (Streaming)

**Endpoint**: `POST /api/ai/chat`

**Request**:
```json
{
  "messages": [
    { "role": "user", "content": "Hello" },
    { "role": "assistant", "content": "Hi there!" },
    { "role": "user", "content": "How are you?" }
  ]
}
```

**Response**: Server-Sent Events (SSE) stream

**Runtime**: Edge

#### Message Analysis

**Endpoint**: `POST /api/ai/analyze`

**Request**:
```json
{
  "message": "I'm very happy with your service!"
}
```

**Response**:
```json
{
  "sentiment": "positive",
  "intent": "satisfaction",
  "confidence": 0.95
}
```

### Voice API Endpoints

#### Text to Speech

**Endpoint**: `POST /api/voice/text-to-speech`

**Request**:
```json
{
  "text": "Hello, this is a test message",
  "voiceId": "EXAVITQu4vr4xnSDxMaL"
}
```

**Response**: Audio file (audio/mpeg)

**Headers**:
- `Content-Type: audio/mpeg`
- `Content-Length: <bytes>`

#### Transcribe Audio

**Endpoint**: `POST /api/voice/transcribe`

**Request**: FormData with 'audio' file

**Response**:
```json
{
  "transcription": "This is the transcribed text"
}
```

## State Management

### Zustand Stores

#### Dashboard Configuration Store

**Location**: `lib/stores/dashboard-config.ts`

**State**:
- `config`: Current dashboard configuration
- `updateWidget()`: Update individual widget
- `addWidget()`: Add new widget
- `removeWidget()`: Remove widget
- `updateConfig()`: Update global config
- `resetConfig()`: Reset to defaults

**Persistence**: localStorage (key: `dashboard-config`)

#### WhatsApp Store

**Location**: `lib/stores/whatsapp-store.ts`

**State**:
- `conversations`: Array of conversations
- `activeConversationId`: Currently selected conversation
- `isConnected`: WhatsApp connection status
- `setConversations()`: Set all conversations
- `addMessage()`: Add message to conversation
- `updateMessageStatus()`: Update message delivery status
- `setActiveConversation()`: Set active conversation
- `setConnectionStatus()`: Update connection status
- `markAsRead()`: Mark conversation as read

**Persistence**: None (session-based)

## Service Layer

### WhatsApp Service

**Location**: `lib/services/whatsapp-service.ts`

**Methods**:
- `sendMessage(params)`: Send WhatsApp message
- `downloadMedia(mediaId)`: Download media file
- `markAsRead(messageId)`: Mark message as read

**Dependencies**: axios, WhatsApp Cloud API

### AI Service

**Location**: `lib/services/ai-service.ts`

**Methods**:
- `generateResponse(message, history)`: Generate AI response
- `streamResponse(message, history)`: Stream AI response
- `analyzeMessage(message)`: Analyze sentiment and intent

**Dependencies**: @ai-sdk/openai, ai

### ElevenLabs Service

**Location**: `lib/services/elevenlabs-service.ts`

**Methods**:
- `initialize()`: Initialize ElevenLabs client
- `textToSpeech(text, voiceId)`: Convert text to speech
- `transcribeAudio(buffer)`: Transcribe audio (placeholder)
- `getVoices()`: Get available voices

**Dependencies**: elevenlabs

## Component Architecture

### Widget System

Widgets are self-contained, configurable components that render based on dashboard configuration.

**Base Widget Interface**:
```typescript
interface WidgetProps {
  widget: DashboardWidget
}
```

**Available Widgets**:

1. **ConversationsWidget**
   - Path: `components/widgets/conversations-widget.tsx`
   - Purpose: Display and manage WhatsApp conversations
   - Features: Message list, chat interface, send messages

2. **AIAssistantWidget**
   - Path: `components/widgets/ai-assistant-widget.tsx`
   - Purpose: AI-powered conversation assistance
   - Features: Streaming chat, conversation analysis

3. **VoiceTranscriptionWidget**
   - Path: `components/widgets/voice-transcription-widget.tsx`
   - Purpose: Text-to-speech and transcription
   - Features: TTS generation, audio playback, history

## Configuration System

### Environment Variables

**Required**:
- `WHATSAPP_API_TOKEN`: Meta WhatsApp API access token
- `WHATSAPP_PHONE_NUMBER_ID`: WhatsApp phone number ID
- `WHATSAPP_WEBHOOK_VERIFY_TOKEN`: Webhook verification token
- `OPENAI_API_KEY`: OpenAI API key

**Optional**:
- `ANTHROPIC_API_KEY`: Anthropic API key (if using Claude)
- `ELEVENLABS_API_KEY`: ElevenLabs API key
- `ELEVENLABS_VOICE_ID`: Default voice ID
- `NEXT_PUBLIC_APP_URL`: Application URL

### Runtime Configuration

Dashboard configuration is stored in browser localStorage and can be modified through the UI or programmatically.

**Default Configuration**:
```typescript
{
  widgets: [
    { id: 'conversations-main', type: 'conversations', ... },
    { id: 'ai-assistant', type: 'ai-assistant', ... },
    { id: 'voice-transcription', type: 'voice-transcription', ... }
  ],
  theme: 'light',
  layout: 'grid',
  aiProvider: 'openai',
  voiceEnabled: true
}
```

## Security Specifications

### Authentication & Authorization

- **WhatsApp**: Bearer token authentication
- **OpenAI**: API key in headers
- **ElevenLabs**: API key in client initialization

### Webhook Security

1. **Verification**: Token-based verification for webhook setup
2. **Signature Validation**: Validate Meta webhook signatures (recommended for production)
3. **HTTPS Only**: All webhooks must use HTTPS

### Data Protection

1. **Environment Variables**: Never commit API keys
2. **Client-Side**: No sensitive data in localStorage
3. **API Routes**: Server-side only access to API keys
4. **CORS**: Configured for same-origin only

## Performance Specifications

### Target Metrics

| Metric | Target | Current |
|--------|--------|---------|
| First Contentful Paint | < 1.5s | ~1.2s |
| Largest Contentful Paint | < 2.5s | ~2.0s |
| Time to Interactive | < 3.5s | ~3.0s |
| Cumulative Layout Shift | < 0.1 | ~0.05 |
| First Input Delay | < 100ms | ~50ms |

### Optimization Strategies

1. **Code Splitting**: Widgets loaded on demand
2. **Edge Runtime**: API routes use edge runtime where possible
3. **Streaming**: AI responses stream for better perceived performance
4. **Caching**: Static assets cached with aggressive headers
5. **Bundle Size**: Tree-shaking and minification

## Use Cases Specifications

### Use Case 1: AI Chatbot Assistant

**User Story**: As a customer support agent, I want AI suggestions for responses so I can reply faster and more accurately.

**Flow**:
1. User opens AI Assistant widget
2. User asks question about a conversation
3. AI analyzes context and provides suggestions
4. User can copy/modify suggestion
5. User sends message to customer

**Components**:
- AIAssistantWidget
- AI Service
- Chat API endpoint

**Performance**: Streaming responses within 2 seconds

### Use Case 2: Voice Message Transcription

**User Story**: As a customer support agent, I want to convert text to speech and transcribe voice messages to handle audio content efficiently.

**Flow**:
1. User opens Voice & Transcription widget
2. User enters text to convert
3. System generates audio using ElevenLabs
4. User plays/downloads audio
5. (Future) User uploads audio to transcribe

**Components**:
- VoiceTranscriptionWidget
- ElevenLabs Service
- Voice API endpoints

**Performance**: TTS generation within 3 seconds

## Extension Points

### Adding New Widgets

1. Create widget component in `components/widgets/`
2. Add widget type to `DashboardWidget` type
3. Register in `dashboard-layout.tsx` render function
4. Add configuration in `config-dialog.tsx`

### Adding New AI Providers

1. Install provider SDK: `npm install @ai-sdk/anthropic`
2. Update `ai-service.ts` to support provider
3. Add provider option to `DashboardConfig`
4. Update configuration UI

### Adding New Features

**Recommended Architecture**:
1. Service layer for external integrations
2. API route for backend logic
3. Widget component for UI
4. Zustand store for state (if needed)

## Testing Specifications

### Unit Testing

- **Framework**: Jest (recommended)
- **Coverage Target**: > 70%
- **Focus Areas**: Services, utilities, hooks

### Integration Testing

- **Framework**: Playwright or Cypress
- **Coverage**: Critical user flows
- **Scenarios**: Message sending, AI chat, voice generation

### E2E Testing

- **Environment**: Staging with test WhatsApp number
- **Scenarios**: Full conversation flow, webhook handling

## Deployment Specifications

### Vercel (Recommended)

**Configuration**:
```json
{
  "buildCommand": "npm run build",
  "outputDirectory": ".next",
  "framework": "nextjs",
  "regions": ["iad1"]
}
```

**Environment Variables**: Set in Vercel dashboard

### Docker (Self-Hosted)

**Dockerfile**:
```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build
EXPOSE 3000
CMD ["npm", "start"]
```

### Performance Recommendations

1. Enable gzip compression
2. Use CDN for static assets
3. Configure Redis for session storage (if needed)
4. Implement rate limiting
5. Use HTTP/2

## Monitoring & Logging

### Recommended Tools

- **Error Tracking**: Sentry
- **Analytics**: Vercel Analytics or Google Analytics
- **Logging**: Console logs (structured JSON in production)
- **Uptime Monitoring**: UptimeRobot or Pingdom

### Key Metrics

1. API response times
2. Webhook processing time
3. AI generation latency
4. Error rates by endpoint
5. User engagement metrics

## Future Enhancements

### Planned Features

1. **Real-time Updates**: WebSocket support for live messages
2. **Message Templates**: Pre-defined message templates
3. **Analytics Dashboard**: Conversation metrics and insights
4. **Multi-language Support**: i18n implementation
5. **Team Collaboration**: Multi-user support with roles
6. **Advanced AI**: RAG (Retrieval Augmented Generation) for knowledge base
7. **Voice Calls**: WhatsApp voice call integration
8. **Chat Routing**: Intelligent conversation routing
9. **CRM Integration**: Salesforce, HubSpot connectors
10. **Advanced Transcription**: Full Whisper integration for STT

### Scalability Considerations

1. **Database**: Add PostgreSQL for conversation persistence
2. **Queue System**: Add Bull/BullMQ for async message processing
3. **Caching**: Implement Redis for session and cache management
4. **Load Balancing**: Multi-instance deployment
5. **CDN**: CloudFront or Cloudflare for static assets

---

**Document Version**: 1.0  
**Last Updated**: 2025-10-21  
**Maintained By**: Development Team
