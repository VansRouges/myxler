import { useState } from 'react';
import { useChat } from '@/hooks/useChat';
import { Header } from '@/components/chat/Header';
import { ChatArea } from '@/components/chat/ChatArea';
import { InputSection } from '@/components/chat/InputSection';
import { SettingsDialog } from '@/components/chat/SettingsDialog';
import { useToast } from '@/hooks/use-toast';

const Index = () => {
  const [settingsOpen, setSettingsOpen] = useState(false);
  const { toast } = useToast();
  
  const {
    messages,
    isLoading,
    provider,
    setProvider,
    apiKeys,
    setApiKeys,
    hasApiKey,
    sendMessage,
    clearMessages,
  } = useChat();

  const handleSend = async (content: string) => {
    try {
      await sendMessage(content);
    } catch (error) {
      toast({
        title: 'Error',
        description: error instanceof Error ? error.message : 'Failed to send message',
        variant: 'destructive',
      });
    }
  };

  const needsApiKey = !hasApiKey(provider);

  return (
    <div className="flex flex-col h-screen bg-background">
      <Header
        provider={provider}
        onProviderChange={setProvider}
        onOpenSettings={() => setSettingsOpen(true)}
        onClearChat={clearMessages}
        hasMessages={messages.length > 0}
        messages={messages}
      />

      <ChatArea
        messages={messages}
        isLoading={isLoading}
        provider={provider}
      />

      {needsApiKey && (
        <div className="px-4 py-2 bg-secondary border-t border-border">
          <p className="text-sm text-center text-muted-foreground">
            Add your {provider === 'claude' ? 'Claude' : provider === 'perplexity' ? 'Perplexity' : 'Gemini'} API key in{' '}
            <button
              onClick={() => setSettingsOpen(true)}
              className="underline hover:text-foreground"
            >
              settings
            </button>{' '}
            to start chatting.
          </p>
        </div>
      )}

      <InputSection
        onSend={handleSend}
        isLoading={isLoading}
        disabled={needsApiKey}
      />

      <SettingsDialog
        open={settingsOpen}
        onOpenChange={setSettingsOpen}
        apiKeys={apiKeys}
        onSave={setApiKeys}
      />
    </div>
  );
};

export default Index;
