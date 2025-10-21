# Quick Start Guide

Get your WhatsApp AI Dashboard up and running in minutes!

## 🚀 Installation Steps

### 1. Install Dependencies

```bash
npm install
# or
yarn install
# or
pnpm install
```

### 2. Set Up Environment Variables

Create a `.env` file in the root directory:

```bash
cp .env.example .env
```

Then edit `.env` and add your API credentials:

```env
# WhatsApp Configuration (Get from Meta Business)
WHATSAPP_API_TOKEN=your_token_here
WHATSAPP_PHONE_NUMBER_ID=your_phone_number_id
WHATSAPP_BUSINESS_ACCOUNT_ID=your_account_id
WHATSAPP_WEBHOOK_VERIFY_TOKEN=any_secret_token_you_choose

# AI Configuration (Get from OpenAI)
OPENAI_API_KEY=sk-your_openai_key_here

# Voice Configuration (Get from ElevenLabs) - Optional
ELEVENLABS_API_KEY=your_elevenlabs_key
ELEVENLABS_VOICE_ID=EXAVITQu4vr4xnSDxMaL

# App Configuration
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

### 3. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser!

## 📱 Getting API Credentials

### WhatsApp (Meta Business)

1. Go to [Meta for Developers](https://developers.facebook.com/)
2. Create a new app or select existing
3. Add WhatsApp product
4. Get your:
   - **API Token**: From App Dashboard → WhatsApp → API Setup
   - **Phone Number ID**: From WhatsApp → API Setup → Phone Numbers
   - **Business Account ID**: From WhatsApp → API Setup
5. Set up webhook (see below)

### OpenAI

1. Go to [OpenAI Platform](https://platform.openai.com/)
2. Sign up or log in
3. Navigate to API Keys
4. Create new secret key
5. Copy and paste into `.env`

### ElevenLabs (Optional)

1. Go to [ElevenLabs](https://elevenlabs.io/)
2. Sign up for free account
3. Get API key from Profile → API Keys
4. Browse voices and copy Voice ID
5. Add to `.env`

## 🔗 Setting Up WhatsApp Webhook

### For Development (Using ngrok)

1. Install ngrok: `npm install -g ngrok`
2. Run your dev server: `npm run dev`
3. In another terminal: `ngrok http 3000`
4. Copy the HTTPS URL (e.g., `https://abc123.ngrok.io`)
5. In Meta Dashboard:
   - Go to WhatsApp → Configuration → Webhook
   - Set URL: `https://abc123.ngrok.io/api/whatsapp/webhook`
   - Set Verify Token: Your `WHATSAPP_WEBHOOK_VERIFY_TOKEN`
   - Click Verify and Save
   - Subscribe to `messages` events

### For Production

1. Deploy to Vercel/your host
2. Use your production URL: `https://yourdomain.com/api/whatsapp/webhook`
3. Follow same steps as development

## ✅ Verify Everything Works

### Test WhatsApp Connection

1. Send a test message to your WhatsApp Business number
2. Check browser console for webhook logs
3. Message should appear in your dashboard

### Test AI Assistant

1. Open AI Assistant widget
2. Ask: "Hello, can you help me?"
3. You should get an AI response

### Test Voice Features

1. Open Voice & Transcription widget
2. Enter text: "Hello, this is a test"
3. Click "Convert to Speech"
4. Audio should be generated and playable

## 🎨 Customization

### Configure Dashboard

1. Click "Configure" button in header
2. Toggle widgets on/off
3. Enable/disable features
4. Changes save automatically

### Change Theme

Click the sun/moon icon in header to switch between light/dark mode.

## 📚 Learn More

- **Full Documentation**: See [README.md](./README.md)
- **Technical Specs**: See [SPECIFICATIONS.md](./SPECIFICATIONS.md)
- **WhatsApp API Docs**: [Meta WhatsApp Cloud API](https://developers.facebook.com/docs/whatsapp/cloud-api)
- **AI SDK Docs**: [Vercel AI SDK](https://sdk.vercel.ai/docs)
- **Next.js Docs**: [Next.js 15](https://nextjs.org/docs)

## 🐛 Troubleshooting

### WhatsApp Not Connecting

- ✅ Check API token is correct
- ✅ Verify webhook URL is accessible (use ngrok for local dev)
- ✅ Ensure verify token matches in both `.env` and Meta dashboard
- ✅ Check webhook is subscribed to `messages` events

### AI Not Responding

- ✅ Verify OpenAI API key is valid
- ✅ Check API key has credits
- ✅ Look at browser console for errors
- ✅ Check Network tab for API responses

### Voice Not Working

- ✅ Verify ElevenLabs API key
- ✅ Check voice ID is valid
- ✅ Ensure browser supports audio playback
- ✅ Check browser console for errors

## 🚢 Deploy to Production

### Vercel (Recommended)

1. Push code to GitHub
2. Import project in Vercel
3. Add environment variables
4. Deploy!

### Other Platforms

Works on any platform supporting Next.js 15:
- Netlify
- AWS Amplify  
- Railway
- Render
- Self-hosted

## 💡 Tips

1. **Start with Test Mode**: Use WhatsApp test numbers before production
2. **Monitor Costs**: Keep eye on OpenAI and ElevenLabs usage
3. **Use Webhooks**: Required for real-time message reception
4. **HTTPS Only**: WhatsApp webhooks require HTTPS
5. **Rate Limits**: Be aware of API rate limits

## 🎉 You're Ready!

Your WhatsApp AI Dashboard is now set up and ready to use. Start managing conversations with AI-powered assistance!

Need help? Check the documentation or open an issue on GitHub.

---

Happy coding! 🚀
