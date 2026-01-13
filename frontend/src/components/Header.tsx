export function Header() {
  return (
    <header className="bg-[#1b1b1b] sticky top-0 z-10">
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center gap-4">
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2">
            {/* Swagger-style logo */}
            <svg className="w-10 h-10" viewBox="0 0 40 40" fill="none">
              <circle cx="20" cy="20" r="18" fill="#85ea2d"/>
              <path d="M14 20h12M20 14v12" stroke="#1b1b1b" strokeWidth="3" strokeLinecap="round"/>
            </svg>
            <div>
              <h1 className="text-xl font-bold text-white tracking-tight">
                SwaggerPal
              </h1>
              <p className="text-xs text-gray-400">
                AI-Powered API Documentation Assistant
              </p>
            </div>
          </div>
        </div>
        <div className="ml-auto flex items-center gap-4">
          <a 
            href="https://swagger.io/specification/" 
            target="_blank" 
            rel="noopener noreferrer"
            className="text-sm text-gray-400 hover:text-[#85ea2d] transition-colors"
          >
            OpenAPI Spec ↗
          </a>
        </div>
      </div>
    </header>
  );
}
