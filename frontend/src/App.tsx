import { useState, useCallback } from 'react';
import { Header } from './components/Header';
import { InputPanel } from './components/InputPanel';
import { ChatPanel } from './components/ChatPanel';
import { ErrorBanner } from './components/ErrorBanner';
import { processDocumentation, sendMessage } from './services/api';
import type { Message } from './types';

function App() {
  const [isProcessing, setIsProcessing] = useState(false);
  const [sessionId, setSessionId] = useState<string | null>(null);
  const [endpointCount, setEndpointCount] = useState(0);
  const [messages, setMessages] = useState<Message[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleProcess = useCallback(async (content?: string, url?: string) => {
    setIsProcessing(true);
    setError(null);

    try {
      const result = await processDocumentation(content, url);
      setSessionId(result.session_id);
      setEndpointCount(result.endpoint_count);
      setMessages([]);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to process documentation');
    } finally {
      setIsProcessing(false);
    }
  }, []);

  const handleReset = useCallback(() => {
    setSessionId(null);
    setEndpointCount(0);
    setMessages([]);
    setError(null);
  }, []);

  const handleSendMessage = useCallback(async (content: string) => {
    if (!sessionId) return;

    const userMessage: Message = {
      id: `user-${Date.now()}`,
      role: 'user',
      content,
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setIsLoading(true);
    setError(null);

    try {
      const response = await sendMessage(sessionId, content);
      
      const assistantMessage: Message = {
        id: `assistant-${Date.now()}`,
        role: 'assistant',
        content: response.answer,
        endpoints: response.relevant_endpoints,
        timestamp: new Date(),
      };

      setMessages((prev) => [...prev, assistantMessage]);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to send message');
    } finally {
      setIsLoading(false);
    }
  }, [sessionId]);

  return (
    <div className="min-h-screen bg-[#fafafa]">
      <Header />
      
      <main className="max-w-6xl mx-auto px-6 py-8 space-y-6">
        {error && (
          <ErrorBanner message={error} onDismiss={() => setError(null)} />
        )}
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Input Panel */}
          <div className="lg:sticky lg:top-24 lg:self-start">
            <InputPanel
              onProcess={handleProcess}
              isProcessing={isProcessing}
              isProcessed={!!sessionId}
              endpointCount={endpointCount}
              onReset={handleReset}
            />
          </div>
          
          {/* Chat Panel */}
          <div>
            <ChatPanel
              messages={messages}
              onSendMessage={handleSendMessage}
              isLoading={isLoading}
              isEnabled={!!sessionId}
            />
          </div>
        </div>
      </main>
      
      {/* Footer */}
      <footer className="border-t border-[#d8dde7] mt-12 py-6 bg-white">
        <div className="max-w-6xl mx-auto px-6 text-center text-sm text-[#6b7280]">
          <p>
            Powered by OpenAI • Built with React & FastAPI • 
            <span className="text-[#85ea2d] font-semibold"> Swagger</span>-inspired
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;
