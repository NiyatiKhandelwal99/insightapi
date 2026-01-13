# InsightAPI 🤖

AI-powered OpenAPI/Swagger documentation assistant. Upload your API docs and ask questions in natural language!

## Features

- 📝 **Paste or URL**: Paste OpenAPI/Swagger specs directly or load from a URL
- 🤖 **AI-Powered Q&A**: Ask natural language questions about your API
- 🔍 **Semantic Search**: Find relevant endpoints based on meaning, not just keywords
- ⚡ **Fast & Modern**: Built with React, FastAPI, and ChromaDB
- 💰 **100% Free**: Uses Groq's free API with Llama 3.3 70B

## Tech Stack

- **Frontend**: React + TypeScript + Vite + Tailwind CSS
- **Backend**: Python + FastAPI
- **Vector DB**: ChromaDB (for semantic search)
- **LLM**: Groq API with Llama 3.3 70B (FREE!)

## Quick Start

### Prerequisites

- Node.js 18+
- Python 3.10+
- Groq API Key (free from https://console.groq.com/keys)

### 1. Clone and Setup

```bash
git clone https://github.com/YOUR_USERNAME/insightapi.git
cd insightapi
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
echo "GROQ_API_KEY=your_groq_api_key_here" > .env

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

## Deployment

### Deploy to Railway (Backend)

1. Push your code to GitHub
2. Go to https://railway.app and import your repository
3. Set Root Directory to `backend`
4. Add environment variable: `GROQ_API_KEY`
5. Deploy!

### Deploy to Vercel (Frontend)

1. Go to https://vercel.com and import your repository
2. Set Root Directory to `frontend`
3. Add environment variable: `VITE_API_URL=https://your-backend-url.railway.app/api`
4. Deploy!

## Environment Variables

| Service | Variable | Description | Required |
|---------|----------|-------------|----------|
| Backend | `GROQ_API_KEY` | Your Groq API key from console.groq.com | Yes |
| Frontend | `VITE_API_URL` | Your deployed backend URL (only for production) | No |

## Get Your Free Groq API Key

1. Go to https://console.groq.com/keys
2. Sign up with Google/GitHub (completely free)
3. Click "Create API Key"
4. Copy and paste into your `.env` file

**Groq Free Tier**: 14,400 requests/day with Llama 3.3 70B - more than enough for most use cases!

## License

MIT

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.
