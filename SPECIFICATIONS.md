# WhatsApp AI Dashboard - Technical Specifications

## Table of Contents
1. [Overview](#overview)
2. [Architecture](#architecture)
3. [Technology Stack](#technology-stack)
4. [Data Models](#data-models)
5. [API Specifications](#api-specifications)
6. [Component Specifications](#component-specifications)
7. [State Management](#state-management)
8. [Integration Points](#integration-points)
9. [Security](#security)
10. [Performance](#performance)

## Overview

### Project Goals
Build a highly configurable WhatsApp Business dashboard with AI capabilities that enables:
- Real-time conversation management
- AI-powered customer support automation
- Voice message transcription and processing
- Flexible configuration system
- Modern, responsive user interface

### Key Requirements
- Next.js 15 with App Router
- React 18 function components only
- TypeScript for type safety
- TailwindCSS 3 for styling
- shadcn/ui component library
- Vercel AI SDK for AI features
- ElevenLabs integration for voice processing

## Architecture

### High-Level Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                     Client (Browser)                         │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐      │
│  │  Dashboard   │  │ AI Assistant │  │    Voice     │      │
│  │  Components  │  │              │  │ Transcription│      │
│  └──────────────┘  └──────────────┘  └──────────────┘      │
│         │                  │                  │              │
│         └──────────────────┴──────────────────┘              │
│                            │                                 │
└────────────────────────────┼─────────────────────────────────┘
                             │
                    ┌────────▼────────┐
                    │   Next.js 15    │
                    │   API Routes    │
                    └────────┬────────┘
                             │
        ┌────────────────────┼────────────────────┐
        │                    │                    │
   ┌────▼─────┐      ┌──────▼──────┐      ┌─────▼─────┐
   │ WhatsApp │      │   OpenAI    │      │ ElevenLabs│
   │   Meta   │      │     API     │      │    API    │
   │   API    │      │             │      │           │
   └──────────┘      └─────────────┘      └───────────┘
```

### Design Patterns

#### 1. Service Layer Pattern
All external API integrations are abstracted into service classes:
- `WhatsAppAPIService`: Handles WhatsApp Business API calls
- `ElevenLabsAPIService`: Manages voice processing

```typescript
// Service instantiation
export const whatsappAPI = new WhatsAppAPIService();
export const elevenLabsAPI = new ElevenLabsAPIService();
```

#### 2. State Management Pattern
- **Global State**: Zustand stores for cross-component state
- **Local State**: React hooks for component-specific state
- **Persistence**: localStorage for configuration persistence

#### 3. Component Composition
- **Atomic Design**: Small, reusable components
- **Container/Presenter**: Separation of logic and presentation
- **Compound Components**: Related components work together

## Technology Stack

### Core Framework
- **Next.js 15.0.0**: React framework with App Router
- **React 18.3.1**: UI library
- **TypeScript 5.6.3**: Type safety

### Styling
- **TailwindCSS 3.4.14**: Utility-first CSS
- **tailwindcss-animate**: Animation utilities
- **class-variance-authority**: Component variants
- **tailwind-merge**: Conditional classes

### UI Components
- **Radix UI**: Accessible component primitives
  - @radix-ui/react-avatar
  - @radix-ui/react-dialog
  - @radix-ui/react-dropdown-menu
  - @radix-ui/react-label
  - @radix-ui/react-select
  - @radix-ui/react-separator
  - @radix-ui/react-switch
  - @radix-ui/react-tabs
  - @radix-ui/react-toast
- **lucide-react**: Icon library
- **shadcn/ui**: Component collection

### State & Data
- **Zustand 4.5.5**: State management
- **Zod 3.23.8**: Schema validation

### AI Integration
- **ai 3.4.0**: Vercel AI SDK
- **@ai-sdk/openai**: OpenAI integration

## Data Models

### WhatsApp Types

```typescript
// Message representation
interface WhatsAppMessage {
  id: string;
  from: string;
  to: string;
  timestamp: number;
  type: 'text' | 'image' | 'audio' | 'video' | 'document';
  text?: { body: string };
  image?: { id: string; mime_type: string; sha256: string; caption?: string };
  audio?: { id: string; mime_type: string };
  context?: { message_id: string };
}

// Contact representation
interface WhatsAppContact {
  wa_id: string;
  name: string;
  profile_picture?: string;
}

// Conversation container
interface WhatsAppConversation {
  id: string;
  contact: WhatsAppContact;
  messages: WhatsAppMessage[];
  lastMessage: WhatsAppMessage;
  unreadCount: number;
  status: 'active' | 'archived' | 'pending';
  tags: string[];
}
```

### Configuration Types

```typescript
// Dashboard configuration
interface DashboardConfig {
  id: string;
  name: string;
  layout: DashboardLayout;
  features: FeatureConfig;
  theme: ThemeConfig;
}

// Feature toggles and settings
interface FeatureConfig {
  aiSupport: {
    enabled: boolean;
    model: string;
    temperature: number;
    maxTokens: number;
    systemPrompt: string;
  };
  voiceTranscription: {
    enabled: boolean;
    provider: 'elevenlabs';
    language: string;
    autoTranscribe: boolean;
  };
  autoResponder: {
    enabled: boolean;
    businessHours: BusinessHours;
    templates: AutoResponseTemplate[];
  };
  analytics: {
    enabled: boolean;
    metrics: string[];
  };
}
```

## API Specifications

### WhatsApp Webhook Endpoint

**Endpoint**: `/api/whatsapp/webhook`

**GET - Webhook Verification**
```typescript
Query Parameters:
- hub.mode: 'subscribe'
- hub.verify_token: string
- hub.challenge: string

Response: 200 OK with challenge value
```

**POST - Receive Messages**
```typescript
Request Body: WhatsAppWebhookPayload
Response: { success: boolean }
```

### Send Message Endpoint

**Endpoint**: `/api/whatsapp/send`

**POST**
```typescript
Request Body: {
  to: string;
  type: 'text' | 'template' | 'audio';
  text?: { body: string; preview_url?: boolean };
  template?: { name: string; language: { code: string } };
  audio?: { link: string };
}

Response: {
  success: boolean;
  messageId?: string;
  error?: string;
}
```

### AI Chat Endpoint

**Endpoint**: `/api/ai/chat`

**POST** (Streaming)
```typescript
Request Body: {
  messages: Message[];
  config?: {
    model?: string;
    temperature?: number;
    maxTokens?: number;
    systemPrompt?: string;
  };
}

Response: StreamingTextResponse (Server-Sent Events)
```

### Transcription Endpoint

**Endpoint**: `/api/ai/transcribe`

**POST**
```typescript
Request Body: FormData with 'audio' file

Response: {
  text: string;
  language: string;
  duration: number;
}
```

### Text-to-Speech Endpoint

**Endpoint**: `/api/ai/text-to-speech`

**POST**
```typescript
Request Body: {
  text: string;
  voiceId?: string;
  modelId?: string;
}

Response: audio/mpeg binary
```

## Component Specifications

### Dashboard Layout Components

#### Sidebar
**File**: `components/dashboard/sidebar.tsx`

**Props**:
```typescript
interface SidebarProps {
  className?: string;
}
```

**Features**:
- Collapsible navigation
- Icon-based menu items
- Active state management
- Responsive design

#### Header
**File**: `components/dashboard/header.tsx`

**Features**:
- User profile display
- Notification center
- Settings access
- Responsive layout

### Conversation Components

#### ConversationList
**File**: `components/conversations/conversation-list.tsx`

**Features**:
- Display all conversations
- Unread count badges
- Last message preview
- Selection state
- Tag display

#### ChatWindow
**File**: `components/conversations/chat-window.tsx`

**Features**:
- Message display
- Real-time updates
- Message input
- File attachment support
- Send message functionality

### AI Components

#### AIAssistant (Use Case 1)
**File**: `components/ai/ai-assistant.tsx`

**Features**:
- Real-time AI chat
- Streaming responses
- Suggested responses
- Context management
- Configuration integration

**Key Hooks**:
```typescript
const { messages, input, handleInputChange, handleSubmit, isLoading } = useChat({
  api: '/api/ai/chat',
  body: { config: config.features.aiSupport }
});
```

#### VoiceTranscription (Use Case 2)
**File**: `components/voice/voice-transcription.tsx`

**Features**:
- Audio recording
- File upload
- Real-time transcription
- Transcription history
- Audio playback
- Multi-language support

**State Management**:
```typescript
const [isRecording, setIsRecording] = useState(false);
const [isTranscribing, setIsTranscribing] = useState(false);
const [transcriptions, setTranscriptions] = useState<Transcription[]>([]);
```

### Settings Components

#### SettingsPanel
**File**: `components/settings/settings-panel.tsx`

**Features**:
- Tabbed interface
- AI configuration
- Voice settings
- General settings
- Real-time updates
- Persistent storage

## State Management

### Configuration Store
**File**: `lib/stores/config-store.ts`

**Type**: Zustand store with persistence

**State**:
```typescript
interface ConfigStore {
  config: DashboardConfig;
  updateConfig: (updates: Partial<DashboardConfig>) => void;
  resetConfig: () => void;
}
```

**Persistence**: localStorage key `dashboard-config`

### Conversation Store
**File**: `lib/stores/conversation-store.ts`

**Type**: Zustand store

**State**:
```typescript
interface ConversationStore {
  conversations: WhatsAppConversation[];
  selectedConversationId: string | null;
  addConversation: (conversation: WhatsAppConversation) => void;
  updateConversation: (id: string, updates: Partial<WhatsAppConversation>) => void;
  addMessage: (conversationId: string, message: WhatsAppMessage) => void;
  selectConversation: (id: string | null) => void;
  getSelectedConversation: () => WhatsAppConversation | null;
  markAsRead: (conversationId: string) => void;
}
```

## Integration Points

### WhatsApp Business API

**Base URL**: `https://graph.facebook.com/v18.0`

**Authentication**: Bearer token

**Endpoints Used**:
1. Send Messages: `POST /{phone-number-id}/messages`
2. Mark as Read: `POST /{phone-number-id}/messages`
3. Get Media URL: `GET /{media-id}`
4. Download Media: `GET {media-url}`

### OpenAI API

**Used For**:
- Chat completions (GPT-4/GPT-3.5)
- Audio transcription (Whisper)

**Integration**: Via Vercel AI SDK

### ElevenLabs API

**Base URL**: `https://api.elevenlabs.io/v1`

**Used For**:
- Text-to-speech conversion
- Voice selection

**Endpoints**:
1. Text-to-Speech: `POST /text-to-speech/{voice-id}`
2. Get Voices: `GET /voices`

## Security

### Environment Variables
All sensitive data stored in environment variables:
- API keys
- Access tokens
- Webhook secrets

### Webhook Security
- Verify token validation
- Signature verification (production)
- HTTPS only

### API Security
- Rate limiting (recommended)
- Input validation with Zod
- CORS configuration
- Error handling without data leakage

### Best Practices
1. Never expose API keys to client
2. Use server-side API routes for external calls
3. Validate all user inputs
4. Sanitize message content
5. Implement proper error boundaries

## Performance

### Optimization Strategies

#### 1. Code Splitting
- Next.js automatic code splitting
- Dynamic imports for heavy components
- Route-based splitting

#### 2. Image Optimization
- Next.js Image component
- Remote pattern configuration
- Lazy loading

#### 3. API Optimization
- Streaming responses for AI
- Webhook batching
- Message pagination

#### 4. State Management
- Minimal global state
- Local state for UI
- Memoization for expensive computations

#### 5. Caching
- Browser caching
- API response caching
- Static generation where possible

### Performance Targets
- First Contentful Paint: < 1.5s
- Time to Interactive: < 3.5s
- Lighthouse Score: > 90

## Browser Support
- Chrome (latest 2 versions)
- Firefox (latest 2 versions)
- Safari (latest 2 versions)
- Edge (latest 2 versions)

## Mobile Responsiveness
- Responsive design using TailwindCSS
- Mobile-first approach
- Touch-friendly interactions
- Tested on iOS and Android

## Accessibility
- ARIA labels
- Keyboard navigation
- Screen reader support
- Color contrast compliance
- Focus management

## Testing Strategy

### Recommended Testing
1. **Unit Tests**: Component logic, utilities
2. **Integration Tests**: API routes, services
3. **E2E Tests**: User flows
4. **Type Checking**: TypeScript validation

### Tools
- Jest for unit tests
- React Testing Library
- Playwright for E2E
- TypeScript compiler

## Deployment Considerations

### Environment Setup
- Development: `.env.local`
- Staging: `.env.staging`
- Production: `.env.production`

### Build Process
```bash
npm run build
npm run start
```

### Environment Variables in Production
Set all required variables in deployment platform

### Webhook Configuration
Update WhatsApp webhook URL to production domain

### Monitoring
- Error tracking (Sentry recommended)
- Analytics
- Performance monitoring
- Webhook delivery status

## Maintenance

### Regular Tasks
1. Update dependencies
2. Rotate API keys
3. Monitor webhook delivery
4. Review error logs
5. Backup configurations

### Scaling Considerations
- Database for message persistence
- Message queue for webhook processing
- CDN for static assets
- Load balancing for high traffic

## Future Enhancements

### Planned Features
1. Message templates management
2. Advanced analytics
3. Multi-user support
4. Team collaboration
5. Automated chatbot flows
6. Sentiment analysis
7. Message scheduling
8. Export functionality

### Technical Debt
1. Add comprehensive test coverage
2. Implement proper database
3. Add message queue system
4. Enhanced error handling
5. Performance monitoring
6. Security audit
