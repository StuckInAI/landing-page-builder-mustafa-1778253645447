export type Message = {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: number;
};

export type ChatState = {
  messages: Message[];
  loading: boolean;
  error: string | null;
};
