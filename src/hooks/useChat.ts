import { useState, useCallback } from 'react';
import { Message, AIProvider, APIKeys } from '@/types/chat';

export function useChat() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [provider, setProvider] = useState<AIProvider>('claude');
  const [apiKeys, setApiKeys] = useState<APIKeys>({ claude: '', perplexity: '', gemini: '' });

  const hasApiKey = useCallback((p: AIProvider) => {
    return apiKeys[p].trim().length > 0;
  }, [apiKeys]);

  const sendMessage = useCallback(async (content: string) => {
    if (!content.trim() || isLoading) return;

    const currentProvider = provider;
    const apiKey = apiKeys[currentProvider];

    if (!apiKey) {
      const providerNames: Record<AIProvider, string> = {
        claude: 'Claude',
        perplexity: 'Perplexity',
        gemini: 'Gemini',
      };
      throw new Error(`Please add your ${providerNames[currentProvider]} API key in settings.`);
    }

    const userMessage: Message = {
      id: crypto.randomUUID(),
      role: 'user',
      content: content.trim(),
      timestamp: new Date(),
    };

    setMessages(prev => [...prev, userMessage]);
    setIsLoading(true);

    try {
      const conversationHistory = [...messages, userMessage].map(m => ({
        role: m.role,
        content: m.content,
      }));

      let responseContent: string;

      if (currentProvider === 'claude') {
        const response = await fetch('https://api.anthropic.com/v1/messages', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'x-api-key': apiKey,
            'anthropic-version': '2023-06-01',
            'anthropic-dangerous-direct-browser-access': 'true',
          },
          body: JSON.stringify({
            model: 'claude-sonnet-4-5',
            max_tokens: 4096,
            messages: conversationHistory,
          }),
        });

        if (!response.ok) {
          const error = await response.json().catch(() => ({}));
          throw new Error(error.error?.message || `Claude API error: ${response.status}`);
        }

        const data = await response.json();
        responseContent = data.content[0]?.text || 'No response received.';
      } else if (currentProvider === 'perplexity') {
        const response = await fetch('https://api.perplexity.ai/chat/completions', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${apiKey}`,
          },
          body: JSON.stringify({
            model: 'sonar',
            messages: conversationHistory,
          }),
        });

        if (!response.ok) {
          const error = await response.json().catch(() => ({}));
          throw new Error(error.error?.message || `Perplexity API error: ${response.status}`);
        }

        const data = await response.json();
        responseContent = data.choices[0]?.message?.content || 'No response received.';
      } else {
        // Gemini API
        const response = await fetch(
          `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${apiKey}`,
          {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
            },
            body: JSON.stringify({
              contents: conversationHistory.map(msg => ({
                role: msg.role === 'user' ? 'user' : 'model',
                parts: [{ text: msg.content }],
              })),
            }),
          }
        );

        if (!response.ok) {
          const error = await response.json().catch(() => ({}));
          throw new Error(error.error?.message || `Gemini API error: ${response.status}`);
        }

        const data = await response.json();
        responseContent = data.candidates?.[0]?.content?.parts?.[0]?.text || 'No response received.';
      }

      const assistantMessage: Message = {
        id: crypto.randomUUID(),
        role: 'assistant',
        content: responseContent,
        timestamp: new Date(),
        provider: currentProvider,
      };

      setMessages(prev => [...prev, assistantMessage]);
    } finally {
      setIsLoading(false);
    }
  }, [messages, provider, apiKeys, isLoading]);

  const clearMessages = useCallback(() => {
    setMessages([]);
  }, []);

  return {
    messages,
    isLoading,
    provider,
    setProvider,
    apiKeys,
    setApiKeys,
    hasApiKey,
    sendMessage,
    clearMessages,
  };
}
