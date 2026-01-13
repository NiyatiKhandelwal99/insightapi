from fastapi import APIRouter, HTTPException
from ..models.schemas import (
    ProcessRequest, 
    ProcessResponse, 
    ChatRequest, 
    ChatResponse,
    HealthResponse
)
from ..services.parser import OpenAPIParser
from ..services.embeddings import vector_store
from ..services.llm import llm_service

router = APIRouter()

# Store API info per session
session_api_info = {}


@router.get("/health", response_model=HealthResponse)
async def health_check():
    """Health check endpoint."""
    return HealthResponse(
        status="healthy",
        message="SwaggerPal API is running"
    )


@router.post("/process", response_model=ProcessResponse)
async def process_documentation(request: ProcessRequest):
    """Process OpenAPI documentation and prepare it for querying."""
    
    if not request.content and not request.url:
        raise HTTPException(
            status_code=400,
            detail="Either 'content' or 'url' must be provided"
        )
    
    parser = OpenAPIParser()
    
    try:
        # Get the content
        if request.url:
            content = await parser.fetch_from_url(request.url)
        else:
            content = request.content
        
        # Parse the spec
        parser.parse(content)
        
        # Extract endpoints
        endpoints = parser.extract_endpoints()
        
        if not endpoints:
            raise HTTPException(
                status_code=400,
                detail="No API endpoints found in the documentation"
            )
        
        # Create searchable documents
        documents = parser.create_searchable_documents()
        
        # Create a session and store documents
        session_id = vector_store.create_session()
        vector_store.add_documents(session_id, documents)
        
        # Store API info for this session
        session_api_info[session_id] = parser.get_api_info()
        
        return ProcessResponse(
            success=True,
            message=f"Successfully processed API documentation",
            session_id=session_id,
            endpoint_count=len(endpoints)
        )
    
    except ValueError as e:
        raise HTTPException(status_code=400, detail=str(e))
    except Exception as e:
        raise HTTPException(
            status_code=500,
            detail=f"Failed to process documentation: {str(e)}"
        )


@router.post("/chat", response_model=ChatResponse)
async def chat(request: ChatRequest):
    """Ask a question about the processed API documentation."""
    
    if not vector_store.session_exists(request.session_id):
        raise HTTPException(
            status_code=404,
            detail="Session not found. Please process documentation first."
        )
    
    try:
        # Search for relevant endpoints
        relevant = vector_store.search(
            request.session_id, 
            request.question, 
            n_results=5
        )
        
        # Get API info for this session
        api_info = session_api_info.get(request.session_id)
        
        # Generate response using LLM
        answer = llm_service.generate_response(
            request.question,
            relevant,
            api_info
        )
        
        # Format relevant endpoints for response
        relevant_endpoints = [
            {
                "method": r.get("metadata", {}).get("method", ""),
                "path": r.get("metadata", {}).get("path", ""),
                "summary": r.get("metadata", {}).get("summary", ""),
            }
            for r in relevant
        ]
        
        return ChatResponse(
            answer=answer,
            relevant_endpoints=relevant_endpoints
        )
    
    except Exception as e:
        raise HTTPException(
            status_code=500,
            detail=f"Failed to generate response: {str(e)}"
        )
