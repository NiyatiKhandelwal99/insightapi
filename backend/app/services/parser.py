import json
import yaml
import httpx
from typing import Dict, List, Any, Optional


class OpenAPIParser:
    """Parser for OpenAPI/Swagger specifications."""
    
    def __init__(self):
        self.spec: Optional[Dict] = None
        self.endpoints: List[Dict] = []
        self._raw_endpoints: List[Dict] = []  # Store raw data for text generation
    
    async def fetch_from_url(self, url: str) -> str:
        """Fetch OpenAPI spec from a URL."""
        async with httpx.AsyncClient(follow_redirects=True, timeout=30.0) as client:
            response = await client.get(url)
            response.raise_for_status()
            return response.text
    
    def parse(self, content: str) -> Dict:
        """Parse OpenAPI content (JSON or YAML)."""
        content = content.strip()
        
        # Try JSON first
        try:
            self.spec = json.loads(content)
            return self.spec
        except json.JSONDecodeError:
            pass
        
        # Try YAML
        try:
            self.spec = yaml.safe_load(content)
            return self.spec
        except yaml.YAMLError as e:
            raise ValueError(f"Failed to parse content as JSON or YAML: {e}")
        
        return self.spec
    
    def extract_endpoints(self) -> List[Dict]:
        """Extract all endpoints from the parsed spec."""
        if not self.spec:
            raise ValueError("No spec loaded. Call parse() first.")
        
        self.endpoints = []
        self._raw_endpoints = []
        paths = self.spec.get("paths", {})
        
        for path, methods in paths.items():
            if not isinstance(methods, dict):
                continue
            for method, details in methods.items():
                if not isinstance(details, dict):
                    continue
                if method.lower() in ["get", "post", "put", "delete", "patch", "head", "options"]:
                    tags = details.get("tags", [])
                    parameters = self._extract_parameters(details.get("parameters", []))
                    
                    # Raw data for text generation
                    raw_endpoint = {
                        "path": path,
                        "method": method.upper(),
                        "summary": details.get("summary", ""),
                        "description": details.get("description", ""),
                        "operation_id": details.get("operationId", ""),
                        "tags": tags,
                        "parameters": parameters,
                        "request_body": details.get("requestBody"),
                        "responses": details.get("responses", {}),
                    }
                    self._raw_endpoints.append(raw_endpoint)
                    
                    # Metadata-safe version for ChromaDB (all values must be str/int/float/bool)
                    endpoint = {
                        "path": path,
                        "method": method.upper(),
                        "summary": details.get("summary", "") or "",
                        "description": details.get("description", "") or "",
                        "operation_id": details.get("operationId", "") or "",
                        "tags": ", ".join(tags) if tags else "",
                        "has_parameters": len(parameters) > 0,
                        "has_request_body": details.get("requestBody") is not None,
                        "parameter_names": ", ".join([p["name"] for p in parameters]) if parameters else "",
                    }
                    self.endpoints.append(endpoint)
        
        return self.endpoints
    
    def _extract_parameters(self, parameters: List[Dict]) -> List[Dict]:
        """Extract parameter information."""
        if not parameters or not isinstance(parameters, list):
            return []
        result = []
        for param in parameters:
            if isinstance(param, dict):
                result.append({
                    "name": param.get("name", ""),
                    "in": param.get("in", ""),
                    "required": param.get("required", False),
                    "description": param.get("description", ""),
                    "type": param.get("schema", {}).get("type", param.get("type", "unknown")),
                })
        return result
    
    def get_api_info(self) -> Dict:
        """Get general API information."""
        if not self.spec:
            return {}
        
        info = self.spec.get("info", {})
        return {
            "title": info.get("title", "Unknown API"),
            "version": info.get("version", ""),
            "description": info.get("description", ""),
        }
    
    def create_searchable_documents(self) -> List[Dict]:
        """Create documents suitable for vector search."""
        documents = []
        
        for i, raw_endpoint in enumerate(self._raw_endpoints):
            # Create a rich text description for embedding
            text_parts = [
                f"Endpoint: {raw_endpoint['method']} {raw_endpoint['path']}",
            ]
            
            if raw_endpoint['summary']:
                text_parts.append(f"Summary: {raw_endpoint['summary']}")
            
            if raw_endpoint['description']:
                text_parts.append(f"Description: {raw_endpoint['description']}")
            
            if raw_endpoint['tags']:
                text_parts.append(f"Tags: {', '.join(raw_endpoint['tags'])}")
            
            if raw_endpoint['parameters']:
                params = [p['name'] for p in raw_endpoint['parameters']]
                text_parts.append(f"Parameters: {', '.join(params)}")
            
            if raw_endpoint['request_body']:
                text_parts.append("Accepts request body")
            
            # Use the metadata-safe endpoint for storage
            document = {
                "id": f"{raw_endpoint['method']}_{raw_endpoint['path']}".replace("/", "_").replace("{", "").replace("}", ""),
                "text": "\n".join(text_parts),
                "metadata": self.endpoints[i],
            }
            documents.append(document)
        
        return documents
