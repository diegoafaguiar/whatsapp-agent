'use client'

import { Label } from '@/components/ui/label'
import { Switch } from '@/components/ui/switch'
import { Button } from '@/components/ui/button'
import { useDashboardConfig } from '@/lib/stores/dashboard-config'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'

interface ConfigDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function ConfigDialog({ open, onOpenChange }: ConfigDialogProps) {
  const { config, updateConfig, updateWidget } = useDashboardConfig()

  if (!open) return null

  return (
    <div className="fixed inset-0 z-50 bg-background/80 backdrop-blur-sm">
      <div className="fixed left-[50%] top-[50%] z-50 w-full max-w-2xl translate-x-[-50%] translate-y-[-50%]">
        <Card>
          <CardHeader>
            <CardTitle>Dashboard Configuration</CardTitle>
            <CardDescription>
              Customize your dashboard widgets and settings
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Widget Visibility */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold">Widgets</h3>
              
              {config.widgets.map((widget) => (
                <div key={widget.id} className="flex items-center justify-between">
                  <Label htmlFor={widget.id} className="capitalize">
                    {widget.type.replace('-', ' ')}
                  </Label>
                  <Switch
                    id={widget.id}
                    checked={widget.visible}
                    onCheckedChange={(checked) =>
                      updateWidget(widget.id, { visible: checked })
                    }
                  />
                </div>
              ))}
            </div>

            {/* AI Configuration */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold">AI Features</h3>
              
              <div className="flex items-center justify-between">
                <Label htmlFor="voice-enabled">Voice Transcription</Label>
                <Switch
                  id="voice-enabled"
                  checked={config.voiceEnabled}
                  onCheckedChange={(checked) =>
                    updateConfig({ voiceEnabled: checked })
                  }
                />
              </div>
            </div>

            <div className="flex justify-end gap-2">
              <Button variant="outline" onClick={() => onOpenChange(false)}>
                Close
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
