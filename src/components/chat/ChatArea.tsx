import { useEffect, useRef } from 'react';
import { Message, AIProvider } from '@/types/chat';
import { ChatMessage } from './ChatMessage';
import { LoadingIndicator } from './LoadingIndicator';

interface ChatAreaProps {
  messages: Message[];
  isLoading: boolean;
  provider: AIProvider;
}

export function ChatArea({ messages, isLoading, provider }: ChatAreaProps) {
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isLoading]);

  if (messages.length === 0 && !isLoading) {
    return (
      <div className="flex-1 flex items-center justify-center bg-chat-background">
        <div className="text-center px-4">
          <h2 className="text-xl font-medium text-foreground mb-2">Start a conversation</h2>
          <p className="text-muted-foreground text-sm">
            Type a message below to chat with {provider === 'claude' ? 'Claude' : provider === 'perplexity' ? 'Perplexity' : 'Gemini'}
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1 overflow-y-auto bg-chat-background chat-scrollbar">
      <div className="flex flex-col gap-4 p-4 max-w-3xl mx-auto">
        {messages.map((message) => (
          <ChatMessage key={message.id} message={message} />
        ))}
        {isLoading && <LoadingIndicator provider={provider} />}
        <div ref={bottomRef} />
      </div>
    </div>
  );
}
