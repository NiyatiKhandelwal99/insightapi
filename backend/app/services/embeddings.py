import chromadb
from chromadb.config import Settings
from typing import List, Dict, Optional
import uuid


class VectorStore:
    """ChromaDB-based vector store for API documentation."""
    
    def __init__(self):
        # Use in-memory storage for simplicity (can switch to persistent)
        self.client = chromadb.Client(Settings(anonymized_telemetry=False))
        self.collections: Dict[str, chromadb.Collection] = {}
    
    def create_session(self) -> str:
        """Create a new session and return its ID."""
        session_id = str(uuid.uuid4())
        # Create a collection for this session
        self.collections[session_id] = self.client.create_collection(
            name=f"session_{session_id.replace('-', '_')}",
            metadata={"hnsw:space": "cosine"}
        )
        return session_id
    
    def add_documents(
        self, 
        session_id: str, 
        documents: List[Dict]
    ) -> None:
        """Add documents to the session's collection."""
        if session_id not in self.collections:
            raise ValueError(f"Session {session_id} not found")
        
        collection = self.collections[session_id]
        
        ids = [doc["id"] for doc in documents]
        texts = [doc["text"] for doc in documents]
        metadatas = [doc["metadata"] for doc in documents]
        
        collection.add(
            documents=texts,
            ids=ids,
            metadatas=metadatas
        )
    
    def search(
        self, 
        session_id: str, 
        query: str, 
        n_results: int = 5
    ) -> List[Dict]:
        """Search for relevant documents."""
        if session_id not in self.collections:
            raise ValueError(f"Session {session_id} not found")
        
        collection = self.collections[session_id]
        
        results = collection.query(
            query_texts=[query],
            n_results=n_results,
            include=["documents", "metadatas", "distances"]
        )
        
        # Format results
        formatted = []
        if results["ids"] and results["ids"][0]:
            for i, doc_id in enumerate(results["ids"][0]):
                formatted.append({
                    "id": doc_id,
                    "text": results["documents"][0][i] if results["documents"] else "",
                    "metadata": results["metadatas"][0][i] if results["metadatas"] else {},
                    "distance": results["distances"][0][i] if results["distances"] else 0,
                })
        
        return formatted
    
    def delete_session(self, session_id: str) -> None:
        """Delete a session and its collection."""
        if session_id in self.collections:
            collection_name = f"session_{session_id.replace('-', '_')}"
            self.client.delete_collection(collection_name)
            del self.collections[session_id]
    
    def session_exists(self, session_id: str) -> bool:
        """Check if a session exists."""
        return session_id in self.collections


# Global instance
vector_store = VectorStore()
