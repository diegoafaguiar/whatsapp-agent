'use client';

import { useConfigStore } from '@/lib/stores/config-store';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Switch } from '@/components/ui/switch';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

export function SettingsPanel() {
  const { config, updateConfig } = useConfigStore();

  const handleAIToggle = (enabled: boolean) => {
    updateConfig({
      features: {
        ...config.features,
        aiSupport: { ...config.features.aiSupport, enabled },
      },
    });
  };

  const handleVoiceToggle = (enabled: boolean) => {
    updateConfig({
      features: {
        ...config.features,
        voiceTranscription: {
          ...config.features.voiceTranscription,
          enabled,
        },
      },
    });
  };

  const handleSystemPromptChange = (systemPrompt: string) => {
    updateConfig({
      features: {
        ...config.features,
        aiSupport: { ...config.features.aiSupport, systemPrompt },
      },
    });
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Dashboard Configuration</CardTitle>
        <CardDescription>
          Customize your WhatsApp AI Dashboard settings
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Tabs defaultValue="ai">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="ai">AI Settings</TabsTrigger>
            <TabsTrigger value="voice">Voice</TabsTrigger>
            <TabsTrigger value="general">General</TabsTrigger>
          </TabsList>

          <TabsContent value="ai" className="space-y-4">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label>Enable AI Assistant</Label>
                  <p className="text-sm text-muted-foreground">
                    Use AI to help with customer support
                  </p>
                </div>
                <Switch
                  checked={config.features.aiSupport.enabled}
                  onCheckedChange={handleAIToggle}
                />
              </div>

              <Separator />

              <div className="space-y-2">
                <Label>AI Model</Label>
                <Input
                  value={config.features.aiSupport.model}
                  onChange={(e) =>
                    updateConfig({
                      features: {
                        ...config.features,
                        aiSupport: {
                          ...config.features.aiSupport,
                          model: e.target.value,
                        },
                      },
                    })
                  }
                />
              </div>

              <div className="space-y-2">
                <Label>System Prompt</Label>
                <textarea
                  className="min-h-[100px] w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  value={config.features.aiSupport.systemPrompt}
                  onChange={(e) => handleSystemPromptChange(e.target.value)}
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Temperature</Label>
                  <Input
                    type="number"
                    min="0"
                    max="2"
                    step="0.1"
                    value={config.features.aiSupport.temperature}
                    onChange={(e) =>
                      updateConfig({
                        features: {
                          ...config.features,
                          aiSupport: {
                            ...config.features.aiSupport,
                            temperature: parseFloat(e.target.value),
                          },
                        },
                      })
                    }
                  />
                </div>

                <div className="space-y-2">
                  <Label>Max Tokens</Label>
                  <Input
                    type="number"
                    value={config.features.aiSupport.maxTokens}
                    onChange={(e) =>
                      updateConfig({
                        features: {
                          ...config.features,
                          aiSupport: {
                            ...config.features.aiSupport,
                            maxTokens: parseInt(e.target.value),
                          },
                        },
                      })
                    }
                  />
                </div>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="voice" className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label>Enable Voice Transcription</Label>
                <p className="text-sm text-muted-foreground">
                  Automatically transcribe voice messages
                </p>
              </div>
              <Switch
                checked={config.features.voiceTranscription.enabled}
                onCheckedChange={handleVoiceToggle}
              />
            </div>

            <Separator />

            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label>Auto Transcribe</Label>
                <p className="text-sm text-muted-foreground">
                  Automatically transcribe incoming voice messages
                </p>
              </div>
              <Switch
                checked={config.features.voiceTranscription.autoTranscribe}
                onCheckedChange={(checked) =>
                  updateConfig({
                    features: {
                      ...config.features,
                      voiceTranscription: {
                        ...config.features.voiceTranscription,
                        autoTranscribe: checked,
                      },
                    },
                  })
                }
              />
            </div>

            <div className="space-y-2">
              <Label>Language</Label>
              <Input
                value={config.features.voiceTranscription.language}
                onChange={(e) =>
                  updateConfig({
                    features: {
                      ...config.features,
                      voiceTranscription: {
                        ...config.features.voiceTranscription,
                        language: e.target.value,
                      },
                    },
                  })
                }
              />
            </div>
          </TabsContent>

          <TabsContent value="general" className="space-y-4">
            <div className="space-y-2">
              <Label>Dashboard Name</Label>
              <Input
                value={config.name}
                onChange={(e) =>
                  updateConfig({
                    name: e.target.value,
                  })
                }
              />
            </div>

            <Separator />

            <div className="space-y-2">
              <Label>Theme Mode</Label>
              <select
                className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                value={config.theme.mode}
                onChange={(e) =>
                  updateConfig({
                    theme: {
                      ...config.theme,
                      mode: e.target.value as 'light' | 'dark' | 'system',
                    },
                  })
                }
              >
                <option value="light">Light</option>
                <option value="dark">Dark</option>
                <option value="system">System</option>
              </select>
            </div>
          </TabsContent>
        </Tabs>

        <div className="mt-6 flex justify-end">
          <Button>Save Configuration</Button>
        </div>
      </CardContent>
    </Card>
  );
}
