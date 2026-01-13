import { useState, useRef, useEffect } from 'react';
import type { Message } from '../types';

interface ChatPanelProps {
  messages: Message[];
  onSendMessage: (message: string) => void;
  isLoading: boolean;
  isEnabled: boolean;
}

const EXAMPLE_QUESTIONS = [
  "What endpoints are available for pets?",
  "How do I create a new user?",
  "What parameters does the login endpoint need?",
  "Show me all DELETE endpoints",
];

function getMethodColor(method: string): string {
  switch (method.toUpperCase()) {
    case 'GET': return 'bg-[#61affe] text-white';
    case 'POST': return 'bg-[#49cc90] text-white';
    case 'PUT': return 'bg-[#fca130] text-white';
    case 'DELETE': return 'bg-[#f93e3e] text-white';
    case 'PATCH': return 'bg-[#50e3c2] text-[#1b1b1b]';
    default: return 'bg-[#6b7280] text-white';
  }
}

export function ChatPanel({ messages, onSendMessage, isLoading, isEnabled }: ChatPanelProps) {
  const [input, setInput] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (input.trim() && !isLoading && isEnabled) {
      onSendMessage(input.trim());
      setInput('');
    }
  };

  const handleExampleClick = (question: string) => {
    if (!isLoading && isEnabled) {
      onSendMessage(question);
    }
  };

  return (
    <div className="bg-white rounded-lg border border-[#d8dde7] shadow-sm flex flex-col h-[600px]">
      {/* Header */}
      <div className="px-6 py-4 border-b border-[#d8dde7] bg-[#fafafa] rounded-t-lg">
        <h2 className="text-lg font-semibold text-[#3b4151] flex items-center gap-2">
          <div className="w-2 h-6 bg-[#61affe] rounded-full"></div>
          Ask About Your API
        </h2>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-6 space-y-4 bg-[#fafafa]">
        {messages.length === 0 ? (
          <div className="h-full flex flex-col items-center justify-center text-center">
            {isEnabled ? (
              <>
                <div className="w-16 h-16 rounded-2xl bg-[#85ea2d]/20 flex items-center justify-center mb-4">
                  <svg className="w-8 h-8 text-[#85ea2d]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                  </svg>
                </div>
                <h3 className="text-lg font-medium text-[#3b4151] mb-2">Ready to Help!</h3>
                <p className="text-[#6b7280] text-sm mb-6 max-w-sm">
                  Ask me anything about your API documentation. Try one of these examples:
                </p>
                <div className="flex flex-wrap gap-2 justify-center max-w-md">
                  {EXAMPLE_QUESTIONS.map((q, i) => (
                    <button
                      key={i}
                      onClick={() => handleExampleClick(q)}
                      className="px-3 py-1.5 text-xs bg-white border border-[#d8dde7] rounded-full text-[#6b7280] hover:text-[#3b4151] hover:border-[#85ea2d] hover:bg-[#85ea2d]/5 transition-colors"
                    >
                      {q}
                    </button>
                  ))}
                </div>
              </>
            ) : (
              <>
                <div className="w-16 h-16 rounded-2xl bg-[#f4f4f5] flex items-center justify-center mb-4">
                  <svg className="w-8 h-8 text-[#9ca3af]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                  </svg>
                </div>
                <h3 className="text-lg font-medium text-[#9ca3af] mb-2">Load Documentation First</h3>
                <p className="text-[#9ca3af] text-sm max-w-sm">
                  Paste or upload your OpenAPI/Swagger documentation to start asking questions.
                </p>
              </>
            )}
          </div>
        ) : (
          messages.map((message) => (
            <div
              key={message.id}
              className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div
                className={`max-w-[85%] rounded-lg px-4 py-3 ${
                  message.role === 'user'
                    ? 'bg-[#3b4151] text-white'
                    : 'bg-white border border-[#d8dde7] text-[#3b4151]'
                }`}
              >
                <div className="whitespace-pre-wrap text-sm leading-relaxed">
                  {message.content}
                </div>
                {message.endpoints && message.endpoints.length > 0 && (
                  <div className="mt-3 pt-3 border-t border-[#d8dde7] space-y-2">
                    <p className="text-xs text-[#6b7280] font-medium mb-2">Related Endpoints:</p>
                    {message.endpoints.map((ep, i) => (
                      <div key={i} className="flex items-center gap-2 text-xs bg-[#fafafa] rounded-md px-2 py-1.5">
                        <span className={`px-2 py-0.5 rounded font-mono font-bold text-[10px] ${getMethodColor(ep.method)}`}>
                          {ep.method}
                        </span>
                        <span className="font-mono text-[#3b4151]">{ep.path}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          ))
        )}
        {isLoading && (
          <div className="flex justify-start">
            <div className="bg-white border border-[#d8dde7] rounded-lg px-4 py-3">
              <div className="flex items-center gap-2 text-[#6b7280]">
                <svg className="animate-spin h-4 w-4 text-[#85ea2d]" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                </svg>
                <span className="text-sm">Analyzing your API...</span>
              </div>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <form onSubmit={handleSubmit} className="p-4 border-t border-[#d8dde7] bg-white rounded-b-lg">
        <div className="flex gap-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder={isEnabled ? "Ask about your API..." : "Load documentation first..."}
            disabled={!isEnabled || isLoading}
            className="flex-1 px-4 py-3 bg-[#fafafa] border border-[#d8dde7] rounded-lg text-[#3b4151] placeholder-[#9ca3af] focus:outline-none focus:border-[#85ea2d] focus:ring-2 focus:ring-[#85ea2d]/20 disabled:opacity-50"
          />
          <button
            type="submit"
            disabled={!input.trim() || !isEnabled || isLoading}
            className="px-4 py-3 bg-[#85ea2d] hover:bg-[#6dc21d] text-[#1b1b1b] rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
            </svg>
          </button>
        </div>
      </form>
    </div>
  );
}
