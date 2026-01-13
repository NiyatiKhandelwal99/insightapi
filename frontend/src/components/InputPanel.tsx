import { useState } from 'react';
import type { InputMode } from '../types';

interface InputPanelProps {
  onProcess: (content?: string, url?: string) => void;
  isProcessing: boolean;
  isProcessed: boolean;
  endpointCount: number;
  onReset: () => void;
}

export function InputPanel({ 
  onProcess, 
  isProcessing, 
  isProcessed, 
  endpointCount,
  onReset 
}: InputPanelProps) {
  const [mode, setMode] = useState<InputMode>('paste');
  const [content, setContent] = useState('');
  const [url, setUrl] = useState('');

  const handleSubmit = () => {
    if (mode === 'paste' && content.trim()) {
      onProcess(content.trim(), undefined);
    } else if (mode === 'url' && url.trim()) {
      onProcess(undefined, url.trim());
    }
  };

  const canSubmit = mode === 'paste' ? content.trim() : url.trim();

  if (isProcessed) {
    return (
      <div className="bg-white rounded-lg border border-[#d8dde7] shadow-sm p-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-lg bg-[#49cc90] flex items-center justify-center">
              <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-[#3b4151]">Documentation Loaded</h3>
              <p className="text-[#6b7280]">
                <span className="font-mono text-[#49cc90] font-semibold">{endpointCount}</span> endpoint{endpointCount !== 1 ? 's' : ''} ready for questions
              </p>
            </div>
          </div>
          <button
            onClick={onReset}
            className="px-4 py-2 rounded-lg border border-[#d8dde7] text-[#6b7280] hover:text-[#3b4151] hover:border-[#3b4151] transition-colors text-sm font-medium"
          >
            Load New Doc
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg border border-[#d8dde7] shadow-sm p-6 space-y-5">
      <div className="flex items-center gap-2">
        <div className="w-2 h-6 bg-[#85ea2d] rounded-full"></div>
        <h2 className="text-lg font-semibold text-[#3b4151]">Load API Documentation</h2>
      </div>

      {/* Mode Toggle */}
      <div className="flex gap-1 p-1 bg-[#fafafa] rounded-lg border border-[#d8dde7] w-fit">
        <button
          onClick={() => setMode('paste')}
          className={`px-4 py-2 rounded-md text-sm font-medium transition-all ${
            mode === 'paste'
              ? 'bg-[#3b4151] text-white shadow-sm'
              : 'text-[#6b7280] hover:text-[#3b4151]'
          }`}
        >
          Paste Content
        </button>
        <button
          onClick={() => setMode('url')}
          className={`px-4 py-2 rounded-md text-sm font-medium transition-all ${
            mode === 'url'
              ? 'bg-[#3b4151] text-white shadow-sm'
              : 'text-[#6b7280] hover:text-[#3b4151]'
          }`}
        >
          From URL
        </button>
      </div>

      {/* Content Input */}
      {mode === 'paste' ? (
        <div className="space-y-2">
          <label className="text-sm text-[#6b7280] font-medium">
            Paste your OpenAPI/Swagger specification (JSON or YAML)
          </label>
          <textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder={`{
  "openapi": "3.0.0",
  "info": { "title": "My API", "version": "1.0.0" },
  "paths": { ... }
}`}
            className="w-full h-64 px-4 py-3 bg-[#fafafa] border border-[#d8dde7] rounded-lg text-[#3b4151] placeholder-[#9ca3af] focus:outline-none focus:border-[#85ea2d] focus:ring-2 focus:ring-[#85ea2d]/20 resize-none font-mono text-sm"
          />
        </div>
      ) : (
        <div className="space-y-2">
          <label className="text-sm text-[#6b7280] font-medium">
            Enter the URL to your OpenAPI specification
          </label>
          <input
            type="url"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            placeholder="https://petstore.swagger.io/v2/swagger.json"
            className="w-full px-4 py-3 bg-[#fafafa] border border-[#d8dde7] rounded-lg text-[#3b4151] placeholder-[#9ca3af] focus:outline-none focus:border-[#85ea2d] focus:ring-2 focus:ring-[#85ea2d]/20"
          />
        </div>
      )}

      {/* Submit Button */}
      <button
        onClick={handleSubmit}
        disabled={!canSubmit || isProcessing}
        className="w-full py-3 px-6 bg-[#85ea2d] hover:bg-[#6dc21d] text-[#1b1b1b] font-semibold rounded-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 shadow-sm"
      >
        {isProcessing ? (
          <>
            <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
            </svg>
            Processing...
          </>
        ) : (
          <>
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
            Process Documentation
          </>
        )}
      </button>
    </div>
  );
}
