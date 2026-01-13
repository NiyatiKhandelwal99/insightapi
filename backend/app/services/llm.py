from openai import OpenAI
from typing import List, Dict, Optional
from ..core.config import get_settings


class LLMService:
    """Service for interacting with Groq's LLM API (OpenAI-compatible)."""
    
    def __init__(self):
        settings = get_settings()
        # Groq uses OpenAI-compatible API
        self.client = OpenAI(
            api_key=settings.groq_api_key,
            base_url="https://api.groq.com/openai/v1"
        )
        # Llama 3.3 70B - powerful and FREE on Groq!
        self.model = "llama-3.3-70b-versatile"
    
    def generate_response(
        self, 
        question: str, 
        relevant_endpoints: List[Dict],
        api_info: Optional[Dict] = None
    ) -> str:
        """Generate a response based on the question and relevant endpoints."""
        
        # Build context from relevant endpoints
        context_parts = []
        
        if api_info:
            context_parts.append(f"API: {api_info.get('title', 'Unknown')}")
            if api_info.get('description'):
                context_parts.append(f"API Description: {api_info['description']}")
        
        context_parts.append("\nRelevant API Endpoints:")
        
        for i, endpoint in enumerate(relevant_endpoints, 1):
            metadata = endpoint.get("metadata", endpoint)
            ep_parts = [
                f"\n{i}. {metadata.get('method', 'GET')} {metadata.get('path', '/')}",
            ]
            
            if metadata.get('summary'):
                ep_parts.append(f"   Summary: {metadata['summary']}")
            
            if metadata.get('description'):
                ep_parts.append(f"   Description: {metadata['description']}")
            
            if metadata.get('tags'):
                ep_parts.append(f"   Tags: {metadata['tags']}")
            
            if metadata.get('parameter_names'):
                ep_parts.append(f"   Parameters: {metadata['parameter_names']}")
            
            if metadata.get('has_request_body'):
                ep_parts.append("   Accepts request body: Yes")
            
            context_parts.append("\n".join(ep_parts))
        
        context = "\n".join(context_parts)
        
        # Build the prompt
        system_prompt = """You are InsightAPI, an AI assistant specialized in helping users understand and work with API documentation. 

Your role is to:
1. Answer questions about available API endpoints
2. Help users find the right API for their needs
3. Explain how to use specific endpoints
4. Provide clear, concise, and accurate information

When answering:
- Be specific about endpoint paths and HTTP methods
- Mention required parameters when relevant
- If the question can't be answered from the available context, say so
- Use plain text only - NO markdown formatting (no #, **, `, etc.)
- Keep responses conversational and easy to read"""

        user_prompt = f"""Based on the following API documentation context, please answer this question:

{context}

Question: {question}

Please provide a helpful and accurate response based on the API documentation above."""

        try:
            response = self.client.chat.completions.create(
                model=self.model,
                messages=[
                    {"role": "system", "content": system_prompt},
                    {"role": "user", "content": user_prompt}
                ],
                temperature=0.3,
                max_tokens=1000
            )
            
            return response.choices[0].message.content
        
        except Exception as e:
            return f"I apologize, but I encountered an error generating a response: {str(e)}"


# Global instance
llm_service = LLMService()
