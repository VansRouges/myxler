import { useState, useEffect } from 'react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Eye, EyeOff, Check } from 'lucide-react';
import { APIKeys } from '@/types/chat';

interface SettingsDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  apiKeys: APIKeys;
  onSave: (keys: APIKeys) => void;
}

export function SettingsDialog({
  open,
  onOpenChange,
  apiKeys,
  onSave,
}: SettingsDialogProps) {
  const [localKeys, setLocalKeys] = useState<APIKeys>(apiKeys);
  const [showClaude, setShowClaude] = useState(false);
  const [showPerplexity, setShowPerplexity] = useState(false);
  const [showGemini, setShowGemini] = useState(false);

  useEffect(() => {
    if (open) {
      setLocalKeys(apiKeys);
    }
  }, [open, apiKeys]);

  const handleSave = () => {
    onSave(localKeys);
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md bg-background border-border">
        <DialogHeader>
          <DialogTitle className="text-foreground">API Settings</DialogTitle>
          <DialogDescription className="text-muted-foreground">
            Enter your API keys. Keys are stored in memory only and cleared on page refresh.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4 py-4">
          <div className="space-y-2">
            <Label htmlFor="claude-key" className="text-foreground">
              Claude API Key
            </Label>
            <div className="relative">
              <Input
                id="claude-key"
                type={showClaude ? 'text' : 'password'}
                value={localKeys.claude}
                onChange={(e) => setLocalKeys({ ...localKeys, claude: e.target.value })}
                placeholder="sk-ant-..."
                className="pr-10 bg-secondary border-border"
              />
              <Button
                type="button"
                variant="ghost"
                size="icon"
                className="absolute right-0 top-0 h-full px-3 text-muted-foreground hover:text-foreground"
                onClick={() => setShowClaude(!showClaude)}
              >
                {showClaude ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </Button>
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="perplexity-key" className="text-foreground">
              Perplexity API Key
            </Label>
            <div className="relative">
              <Input
                id="perplexity-key"
                type={showPerplexity ? 'text' : 'password'}
                value={localKeys.perplexity}
                onChange={(e) => setLocalKeys({ ...localKeys, perplexity: e.target.value })}
                placeholder="pplx-..."
                className="pr-10 bg-secondary border-border"
              />
              <Button
                type="button"
                variant="ghost"
                size="icon"
                className="absolute right-0 top-0 h-full px-3 text-muted-foreground hover:text-foreground"
                onClick={() => setShowPerplexity(!showPerplexity)}
              >
                {showPerplexity ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </Button>
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="gemini-key" className="text-foreground">
              Gemini API Key
            </Label>
            <div className="relative">
              <Input
                id="gemini-key"
                type={showGemini ? 'text' : 'password'}
                value={localKeys.gemini}
                onChange={(e) => setLocalKeys({ ...localKeys, gemini: e.target.value })}
                placeholder="AIza..."
                className="pr-10 bg-secondary border-border"
              />
              <Button
                type="button"
                variant="ghost"
                size="icon"
                className="absolute right-0 top-0 h-full px-3 text-muted-foreground hover:text-foreground"
                onClick={() => setShowGemini(!showGemini)}
              >
                {showGemini ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </Button>
            </div>
          </div>
        </div>

        <div className="flex justify-end">
          <Button onClick={handleSave} className="bg-primary text-primary-foreground hover:bg-primary/90">
            <Check className="h-4 w-4 mr-2" />
            Save Keys
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
