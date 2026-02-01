import { Settings, Trash2, Download } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { AIProvider, Message } from '@/types/chat';
import { format } from 'date-fns';

interface HeaderProps {
  provider: AIProvider;
  onProviderChange: (provider: AIProvider) => void;
  onOpenSettings: () => void;
  onClearChat: () => void;
  hasMessages: boolean;
  messages: Message[];
}

function exportAsText(messages: Message[]): string {
  return messages
    .map((m) => {
      const time = format(m.timestamp, 'MMM d, yyyy h:mm a');
      const role = m.role === 'user' ? 'You' : m.provider?.toUpperCase() || 'AI';
      return `[${time}] ${role}:\n${m.content}\n`;
    })
    .join('\n---\n\n');
}

function exportAsMarkdown(messages: Message[]): string {
  return messages
    .map((m) => {
      const time = format(m.timestamp, 'MMM d, yyyy h:mm a');
      const role = m.role === 'user' ? '**You**' : `**${m.provider?.toUpperCase() || 'AI'}**`;
      return `### ${role} — ${time}\n\n${m.content}`;
    })
    .join('\n\n---\n\n');
}

function exportAsJson(messages: Message[]): string {
  return JSON.stringify(
    messages.map((m) => ({
      role: m.role,
      content: m.content,
      timestamp: m.timestamp.toISOString(),
      provider: m.provider,
    })),
    null,
    2
  );
}

function downloadFile(content: string, filename: string, mimeType: string) {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

export function Header({
  provider,
  onProviderChange,
  onOpenSettings,
  onClearChat,
  hasMessages,
  messages,
}: HeaderProps) {
  const handleExport = (format: 'text' | 'markdown' | 'json') => {
    const timestamp = new Date().toISOString().split('T')[0];
    
    switch (format) {
      case 'text':
        downloadFile(exportAsText(messages), `chat-${timestamp}.txt`, 'text/plain');
        break;
      case 'markdown':
        downloadFile(exportAsMarkdown(messages), `chat-${timestamp}.md`, 'text/markdown');
        break;
      case 'json':
        downloadFile(exportAsJson(messages), `chat-${timestamp}.json`, 'application/json');
        break;
    }
  };

  return (
    <header className="flex items-center justify-between px-4 py-3 border-b border-border bg-background">
      <h1 className="text-lg font-semibold text-foreground">AI Chat</h1>

      <div className="flex items-center gap-2">
        <Select value={provider} onValueChange={(v) => onProviderChange(v as AIProvider)}>
          <SelectTrigger className="w-[140px] h-9 bg-secondary border-border">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="claude">Claude</SelectItem>
            <SelectItem value="perplexity">Perplexity</SelectItem>
            <SelectItem value="gemini">Gemini</SelectItem>
          </SelectContent>
        </Select>

        {hasMessages && (
          <>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-9 w-9 text-muted-foreground hover:text-foreground"
                  title="Export chat"
                >
                  <Download className="h-4 w-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem onClick={() => handleExport('text')}>
                  Export as Text (.txt)
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => handleExport('markdown')}>
                  Export as Markdown (.md)
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => handleExport('json')}>
                  Export as JSON (.json)
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>

            <Button
              variant="ghost"
              size="icon"
              onClick={onClearChat}
              className="h-9 w-9 text-muted-foreground hover:text-foreground"
              title="Clear chat"
            >
              <Trash2 className="h-4 w-4" />
            </Button>
          </>
        )}

        <Button
          variant="ghost"
          size="icon"
          onClick={onOpenSettings}
          className="h-9 w-9 text-muted-foreground hover:text-foreground"
          title="Settings"
        >
          <Settings className="h-4 w-4" />
        </Button>
      </div>
    </header>
  );
}
