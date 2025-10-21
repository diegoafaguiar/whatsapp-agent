'use client'

import { useState } from 'react'
import { Settings, MessageSquare, Moon, Sun } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { useDashboardConfig } from '@/lib/stores/dashboard-config'
import { useWhatsAppStore } from '@/lib/stores/whatsapp-store'
import { ConfigDialog } from './config-dialog'

export function DashboardHeader() {
  const [showConfig, setShowConfig] = useState(false)
  const { config, updateConfig } = useDashboardConfig()
  const { isConnected } = useWhatsAppStore()

  const toggleTheme = () => {
    const newTheme = config.theme === 'light' ? 'dark' : 'light'
    updateConfig({ theme: newTheme })
    document.documentElement.classList.toggle('dark', newTheme === 'dark')
  }

  return (
    <>
      <header className="border-b bg-card">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <MessageSquare className="h-8 w-8 text-primary" />
              <div>
                <h1 className="text-2xl font-bold">WhatsApp AI Dashboard</h1>
                <p className="text-sm text-muted-foreground">
                  Status:{' '}
                  <span className={isConnected ? 'text-green-600' : 'text-red-600'}>
                    {isConnected ? 'Connected' : 'Disconnected'}
                  </span>
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <Button
                variant="ghost"
                size="icon"
                onClick={toggleTheme}
                aria-label="Toggle theme"
              >
                {config.theme === 'light' ? (
                  <Moon className="h-5 w-5" />
                ) : (
                  <Sun className="h-5 w-5" />
                )}
              </Button>
              
              <Button
                variant="outline"
                onClick={() => setShowConfig(true)}
              >
                <Settings className="h-4 w-4 mr-2" />
                Configure
              </Button>
            </div>
          </div>
        </div>
      </header>

      <ConfigDialog open={showConfig} onOpenChange={setShowConfig} />
    </>
  )
}
