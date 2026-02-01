export type AIProvider = 'claude' | 'perplexity' | 'gemini';

export interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
  provider?: AIProvider;
}

export interface APIKeys {
  claude: string;
  perplexity: string;
  gemini: string;
}
