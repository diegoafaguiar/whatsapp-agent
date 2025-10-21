import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export interface DashboardWidget {
  id: string
  type: 'conversations' | 'analytics' | 'ai-assistant' | 'voice-transcription'
  position: { x: number; y: number }
  size: { width: number; height: number }
  visible: boolean
  config?: Record<string, any>
}

export interface DashboardConfig {
  widgets: DashboardWidget[]
  theme: 'light' | 'dark'
  layout: 'grid' | 'flex'
  aiProvider: 'openai' | 'anthropic'
  voiceEnabled: boolean
}

interface DashboardConfigStore {
  config: DashboardConfig
  updateWidget: (id: string, updates: Partial<DashboardWidget>) => void
  addWidget: (widget: DashboardWidget) => void
  removeWidget: (id: string) => void
  updateConfig: (updates: Partial<DashboardConfig>) => void
  resetConfig: () => void
}

const defaultConfig: DashboardConfig = {
  widgets: [
    {
      id: 'conversations-main',
      type: 'conversations',
      position: { x: 0, y: 0 },
      size: { width: 2, height: 2 },
      visible: true,
    },
    {
      id: 'ai-assistant',
      type: 'ai-assistant',
      position: { x: 2, y: 0 },
      size: { width: 1, height: 2 },
      visible: true,
    },
    {
      id: 'voice-transcription',
      type: 'voice-transcription',
      position: { x: 0, y: 2 },
      size: { width: 3, height: 1 },
      visible: true,
    },
  ],
  theme: 'light',
  layout: 'grid',
  aiProvider: 'openai',
  voiceEnabled: true,
}

export const useDashboardConfig = create<DashboardConfigStore>()(
  persist(
    (set) => ({
      config: defaultConfig,
      updateWidget: (id, updates) =>
        set((state) => ({
          config: {
            ...state.config,
            widgets: state.config.widgets.map((w) =>
              w.id === id ? { ...w, ...updates } : w
            ),
          },
        })),
      addWidget: (widget) =>
        set((state) => ({
          config: {
            ...state.config,
            widgets: [...state.config.widgets, widget],
          },
        })),
      removeWidget: (id) =>
        set((state) => ({
          config: {
            ...state.config,
            widgets: state.config.widgets.filter((w) => w.id !== id),
          },
        })),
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
)
