export interface ProcessResponse {
  success: boolean;
  message: string;
  session_id: string;
  endpoint_count: number;
}

export interface ChatResponse {
  answer: string;
  relevant_endpoints: RelevantEndpoint[];
}

export interface RelevantEndpoint {
  method: string;
  path: string;
  summary: string;
}

export interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  endpoints?: RelevantEndpoint[];
  timestamp: Date;
}

export type InputMode = 'paste' | 'url';

export interface AppState {
  inputMode: InputMode;
  content: string;
  url: string;
  isProcessing: boolean;
  sessionId: string | null;
  endpointCount: number;
  messages: Message[];
  error: string | null;
}
