# SwaggerPal 🤖

AI-powered OpenAPI/Swagger documentation assistant. Upload your API docs and ask questions in natural language!

## Features

- 📝 **Paste or URL**: Paste OpenAPI/Swagger specs directly or load from a URL
- 🤖 **AI-Powered Q&A**: Ask natural language questions about your API
- 🔍 **Semantic Search**: Find relevant endpoints based on meaning, not just keywords
- ⚡ **Fast & Modern**: Built with React, FastAPI, and ChromaDB

## Tech Stack

- **Frontend**: React + TypeScript + Vite + Tailwind CSS
- **Backend**: Python + FastAPI
- **Vector DB**: ChromaDB (for semantic search)
- **LLM**: OpenAI GPT-4o-mini

## Quick Start

### Prerequisites

- Node.js 18+
- Python 3.10+
- OpenAI API Key

### 1. Clone and Setup

```bash
cd YourSwaggerPal
```

### 2. Backend Setup

```bash
cd backend

# Create virtual environment
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate

# Install dependencies
pip install -r requirements.txt

# Create .env file
echo "OPENAI_API_KEY=your_api_key_here" > .env

# Start the server
python main.py
```

The backend will be running at `http://localhost:8000`

### 3. Frontend Setup

```bash
cd frontend

# Install dependencies
npm install

# Start the dev server
npm run dev
```

The frontend will be running at `http://localhost:5173`

## Usage

1. **Load Documentation**: Either paste your OpenAPI/Swagger JSON/YAML content or provide a URL
2. **Process**: Click "Process Documentation" to analyze and index the API
3. **Ask Questions**: Start asking questions like:
   - "What endpoints are available for user authentication?"
   - "How do I create a new resource?"
   - "What parameters does the GET endpoint accept?"

## API Endpoints

- `GET /api/health` - Health check
- `POST /api/process` - Process OpenAPI documentation
- `POST /api/chat` - Ask questions about the processed documentation

## Environment Variables

| Variable | Description | Required |
|----------|-------------|----------|
| `OPENAI_API_KEY` | Your OpenAI API key | Yes |

## License

MIT
