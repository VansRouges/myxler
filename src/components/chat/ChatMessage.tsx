import { format } from 'date-fns';
import { Copy, Check } from 'lucide-react';
import { useState } from 'react';
import { cn } from '@/lib/utils';
import { Message } from '@/types/chat';
import { MarkdownContent } from './MarkdownContent';

interface ChatMessageProps {
  message: Message;
}

export function ChatMessage({ message }: ChatMessageProps) {
  const [copied, setCopied] = useState(false);
  const isUser = message.role === 'user';

  const handleCopy = async () => {
    await navigator.clipboard.writeText(message.content);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };
  
  return (
    <div
      className={cn(
        'flex flex-col gap-1 max-w-[80%] group',
        isUser ? 'self-end items-end' : 'self-start items-start'
      )}
    >
      <div
        className={cn(
          'relative px-4 py-3 rounded-xl text-[15px] leading-relaxed',
          isUser
            ? 'bg-user-bubble text-foreground whitespace-pre-wrap'
            : 'bg-ai-bubble text-foreground border border-border'
        )}
      >
        {isUser ? message.content : <MarkdownContent content={message.content} />}
        <button
          onClick={handleCopy}
          className={cn(
            'absolute -top-2 -right-2 p-1.5 rounded-full bg-background border border-border shadow-sm',
            'opacity-0 group-hover:opacity-100 transition-opacity',
            'hover:bg-muted',
            copied && 'opacity-100'
          )}
          title="Copy message"
        >
          {copied ? (
            <Check className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
          ) : (
            <Copy className="h-3.5 w-3.5 text-muted-foreground" />
          )}
        </button>
      </div>
      <div className="flex items-center gap-2 px-1">
        {!isUser && message.provider && (
          <span className="text-xs text-muted-foreground capitalize">
            {message.provider}
          </span>
        )}
        <span className="text-xs text-muted-foreground">
          {format(message.timestamp, 'h:mm a')}
        </span>
      </div>
    </div>
  );
}
