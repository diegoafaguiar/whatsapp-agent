# WhatsApp AI Dashboard

A highly configurable Next.js 15 dashboard for managing WhatsApp conversations with AI-powered features including customer support automation and voice transcription.

## 🚀 Features

### Core Capabilities
- **WhatsApp Business Integration**: Full integration with Meta's official WhatsApp Business API
- **AI-Powered Customer Support**: Intelligent chatbot using OpenAI GPT models
- **Voice Transcription**: Automatic transcription of voice messages using OpenAI Whisper
- **Highly Configurable Dashboard**: Customizable layout, themes, and feature toggles
- **Real-time Messaging**: Live conversation updates via webhooks
- **Modern UI**: Built with shadcn/ui components and TailwindCSS

### Use Cases

#### 1. AI-Powered Customer Support Chatbot
- Real-time AI assistance for customer inquiries
- Context-aware response generation
- Suggested reply recommendations
- Customizable AI personality and behavior
- Integration with conversation history

#### 2. Voice Message Transcription
- Automatic transcription of WhatsApp voice messages
- Support for recording and file uploads
- Multi-language support
- Transcription history and search
- Integration with ElevenLabs and OpenAI Whisper APIs

## 🛠️ Tech Stack

- **Framework**: Next.js 15 (App Router)
- **Runtime**: React 18
- **Language**: TypeScript
- **Styling**: TailwindCSS 3
- **UI Components**: shadcn/ui (Radix UI primitives)
- **State Management**: Zustand
- **AI Integration**: Vercel AI SDK
- **Voice Processing**: ElevenLabs & OpenAI Whisper
- **WhatsApp**: Meta WhatsApp Business API

## 📋 Prerequisites

- Node.js 18.17.0 or higher
- WhatsApp Business Account
- Meta Developer Account
- OpenAI API Key
- ElevenLabs API Key (optional, for TTS features)

## 🔧 Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd whatsapp-ai-dashboard
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   
   Copy the example environment file:
   ```bash
   cp .env.example .env
   ```

   Fill in your credentials:
   ```env
   # WhatsApp Meta API Configuration
   WHATSAPP_PHONE_NUMBER_ID=your_phone_number_id
   WHATSAPP_BUSINESS_ACCOUNT_ID=your_business_account_id
   WHATSAPP_ACCESS_TOKEN=your_access_token
   WHATSAPP_WEBHOOK_VERIFY_TOKEN=your_webhook_verify_token

   # OpenAI API (for AI SDK)
   OPENAI_API_KEY=your_openai_api_key

   # ElevenLabs API
   ELEVENLABS_API_KEY=your_elevenlabs_api_key

   # Application Configuration
   NEXT_PUBLIC_APP_URL=http://localhost:3000
   ```

4. **Run the development server**
   ```bash
   npm run dev
   ```

5. **Open your browser**
   
   Navigate to [http://localhost:3000](http://localhost:3000)

## 🔐 WhatsApp API Setup

### 1. Create a Meta Developer Account
1. Go to [Meta for Developers](https://developers.facebook.com/)
2. Create a new app
3. Add WhatsApp product to your app

### 2. Configure WhatsApp Business API
1. Get your Phone Number ID from the WhatsApp dashboard
2. Generate a permanent access token
3. Set up webhook URL: `https://your-domain.com/api/whatsapp/webhook`
4. Subscribe to webhook events: `messages`

### 3. Set Webhook Verification
1. Use the same verify token in your `.env` file
2. Meta will send a GET request to verify your webhook
3. The app automatically handles verification

## 🎨 Configuration

The dashboard is highly configurable through the Settings panel:

### AI Settings
- Enable/disable AI assistant
- Configure AI model (GPT-4, GPT-3.5, etc.)
- Customize system prompt
- Adjust temperature and max tokens

### Voice Settings
- Enable/disable voice transcription
- Configure auto-transcribe
- Set default language

### General Settings
- Dashboard name
- Theme mode (light/dark/system)
- Layout preferences

Configuration is persisted locally using Zustand with localStorage.

## 📁 Project Structure

```
whatsapp-ai-dashboard/
├── app/
│   ├── api/
│   │   ├── whatsapp/
│   │   │   ├── webhook/       # WhatsApp webhook handler
│   │   │   └── send/          # Send message endpoint
│   │   └── ai/
│   │       ├── chat/          # AI chat endpoint
│   │       ├── transcribe/    # Voice transcription
│   │       └── text-to-speech/
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx               # Main dashboard page
├── components/
│   ├── ui/                    # shadcn/ui components
│   ├── dashboard/
│   │   ├── sidebar.tsx
│   │   └── header.tsx
│   ├── conversations/
│   │   ├── conversation-list.tsx
│   │   └── chat-window.tsx
│   ├── ai/
│   │   └── ai-assistant.tsx   # Use Case 1
│   ├── voice/
│   │   └── voice-transcription.tsx  # Use Case 2
│   └── settings/
│       └── settings-panel.tsx
├── lib/
│   ├── services/
│   │   ├── whatsapp-api.ts    # WhatsApp API service
│   │   └── elevenlabs-api.ts  # ElevenLabs service
│   ├── stores/
│   │   ├── config-store.ts    # Configuration state
│   │   └── conversation-store.ts
│   └── utils/
│       ├── utils.ts
│       └── date.ts
├── types/
│   ├── whatsapp.ts
│   └── config.ts
└── package.json
```

## 🏗️ Architecture

### Design Principles

1. **Separation of Concerns**: Clear separation between UI, business logic, and API layers
2. **Function Components**: Exclusively uses React function components (no classes)
3. **Loose Coupling**: Components are wired together but remain independent
4. **Type Safety**: Full TypeScript coverage for better developer experience
5. **Service Layer**: API integrations abstracted into dedicated service classes

### Key Patterns

- **Component Composition**: Building complex UIs from smaller, reusable components
- **Custom Hooks**: Business logic encapsulated in custom React hooks
- **State Management**: Zustand for global state, React hooks for local state
- **API Routes**: Next.js API routes for backend functionality
- **Type Definitions**: Shared types for consistency across the application

## 🔌 API Endpoints

### WhatsApp
- `POST /api/whatsapp/send` - Send WhatsApp messages
- `GET /api/whatsapp/webhook` - Webhook verification
- `POST /api/whatsapp/webhook` - Receive webhook events

### AI
- `POST /api/ai/chat` - AI chat completions (streaming)
- `POST /api/ai/transcribe` - Transcribe audio to text
- `POST /api/ai/text-to-speech` - Convert text to speech

## 🧪 Development

### Type Checking
```bash
npm run type-check
```

### Linting
```bash
npm run lint
```

### Build
```bash
npm run build
```

### Production
```bash
npm run start
```

## 🚢 Deployment

### Vercel (Recommended)
1. Push your code to GitHub
2. Import project in Vercel
3. Add environment variables
4. Deploy

### Other Platforms
The app can be deployed to any platform that supports Next.js:
- Netlify
- Railway
- Digital Ocean
- AWS Amplify

## 🔒 Security Considerations

1. **Environment Variables**: Never commit `.env` files
2. **Webhook Verification**: Verify webhook signatures in production
3. **API Keys**: Rotate keys regularly
4. **Rate Limiting**: Implement rate limiting for API endpoints
5. **Input Validation**: Validate all user inputs
6. **CORS**: Configure CORS appropriately for production

## 📚 Documentation

- [Next.js 15 Documentation](https://nextjs.org/docs)
- [WhatsApp Business API](https://developers.facebook.com/docs/whatsapp)
- [OpenAI API](https://platform.openai.com/docs)
- [ElevenLabs API](https://elevenlabs.io/docs)
- [Vercel AI SDK](https://sdk.vercel.ai/docs)
- [shadcn/ui](https://ui.shadcn.com)

## 🤝 Contributing

Contributions are welcome! Please follow these guidelines:
1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Write/update tests
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License.

## 💡 Support

For issues and questions:
- Open an issue on GitHub
- Check the [SPECIFICATIONS.md](./SPECIFICATIONS.md) file for detailed technical information

## 🎯 Roadmap

- [ ] Message templates management
- [ ] Advanced analytics dashboard
- [ ] Multi-agent conversation routing
- [ ] Sentiment analysis
- [ ] Automated chatbot training
- [ ] Message scheduling
- [ ] Export conversations
- [ ] Team collaboration features
