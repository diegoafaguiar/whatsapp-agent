import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { DashboardConfig } from '@/types/config';

const defaultConfig: DashboardConfig = {
  id: 'default',
  name: 'Default Dashboard',
  layout: {
    sidebar: {
      width: 280,
      collapsed: false,
      position: 'left',
    },
    header: {
      height: 64,
      visible: true,
    },
    widgets: [
      {
        id: 'conversations',
        type: 'conversations',
        position: { x: 0, y: 0, width: 4, height: 12 },
        config: {},
        visible: true,
      },
      {
        id: 'ai-chat',
        type: 'ai-chat',
        position: { x: 4, y: 0, width: 8, height: 12 },
        config: {},
        visible: true,
      },
    ],
  },
  features: {
    aiSupport: {
      enabled: true,
      model: 'gpt-4',
      temperature: 0.7,
      maxTokens: 500,
      systemPrompt: 'You are a helpful customer support assistant. Be concise, friendly, and professional.',
    },
    voiceTranscription: {
      enabled: true,
      provider: 'elevenlabs',
      language: 'en',
      autoTranscribe: true,
    },
    autoResponder: {
      enabled: false,
      businessHours: {
        enabled: true,
        timezone: 'UTC',
        schedule: {
          monday: { start: '09:00', end: '17:00' },
          tuesday: { start: '09:00', end: '17:00' },
          wednesday: { start: '09:00', end: '17:00' },
          thursday: { start: '09:00', end: '17:00' },
          friday: { start: '09:00', end: '17:00' },
        },
      },
      templates: [],
    },
    analytics: {
      enabled: true,
      metrics: ['response_time', 'message_count', 'sentiment'],
    },
  },
  theme: {
    mode: 'system',
    primaryColor: '#25D366',
    accentColor: '#128C7E',
  },
};

interface ConfigStore {
  config: DashboardConfig;
  updateConfig: (updates: Partial<DashboardConfig>) => void;
  resetConfig: () => void;
}

export const useConfigStore = create<ConfigStore>()(
  persist(
    (set) => ({
      config: defaultConfig,
      updateConfig: (updates) =>
        set((state) => ({
          config: { ...state.config, ...updates },
        })),
      resetConfig: () => set({ config: defaultConfig }),
    }),
    {
      name: 'dashboard-config',
    }
  )
);
