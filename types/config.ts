export interface DashboardConfig {
  id: string;
  name: string;
  layout: DashboardLayout;
  features: FeatureConfig;
  theme: ThemeConfig;
}

export interface DashboardLayout {
  sidebar: {
    width: number;
    collapsed: boolean;
    position: 'left' | 'right';
  };
  header: {
    height: number;
    visible: boolean;
  };
  widgets: WidgetConfig[];
}

export interface WidgetConfig {
  id: string;
  type: 'conversations' | 'analytics' | 'ai-chat' | 'voice-transcription' | 'quick-replies';
  position: {
    x: number;
    y: number;
    width: number;
    height: number;
  };
  config: Record<string, any>;
  visible: boolean;
}

export interface FeatureConfig {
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
    businessHours: {
      enabled: boolean;
      timezone: string;
      schedule: Record<string, { start: string; end: string }>;
    };
    templates: AutoResponseTemplate[];
  };
  analytics: {
    enabled: boolean;
    metrics: string[];
  };
}

export interface AutoResponseTemplate {
  id: string;
  trigger: string;
  response: string;
  enabled: boolean;
}

export interface ThemeConfig {
  mode: 'light' | 'dark' | 'system';
  primaryColor: string;
  accentColor: string;
  customCss?: string;
}
