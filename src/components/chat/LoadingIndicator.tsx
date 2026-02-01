import { AIProvider } from '@/types/chat';

interface LoadingIndicatorProps {
  provider: AIProvider;
}

export function LoadingIndicator({ provider }: LoadingIndicatorProps) {
  const providerName = provider === 'claude' ? 'Claude' : provider === 'perplexity' ? 'Perplexity' : 'Gemini';

  return (
    <div className="flex items-center gap-2 self-start px-4 py-3 bg-ai-bubble border border-border rounded-xl">
      <span className="text-sm text-muted-foreground">{providerName} is thinking</span>
      <div className="flex gap-1">
        <span
          className="w-1.5 h-1.5 bg-muted-foreground rounded-full animate-pulse-dot"
          style={{ animationDelay: '0s' }}
        />
        <span
          className="w-1.5 h-1.5 bg-muted-foreground rounded-full animate-pulse-dot"
          style={{ animationDelay: '0.2s' }}
        />
        <span
          className="w-1.5 h-1.5 bg-muted-foreground rounded-full animate-pulse-dot"
          style={{ animationDelay: '0.4s' }}
        />
      </div>
    </div>
  );
}
