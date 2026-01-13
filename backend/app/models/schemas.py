from pydantic import BaseModel
from typing import Optional, List


class ProcessRequest(BaseModel):
    content: Optional[str] = None
    url: Optional[str] = None


class ProcessResponse(BaseModel):
    success: bool
    message: str
    session_id: str
    endpoint_count: int


class ChatRequest(BaseModel):
    session_id: str
    question: str


class ChatResponse(BaseModel):
    answer: str
    relevant_endpoints: List[dict]


class HealthResponse(BaseModel):
    status: str
    message: str
