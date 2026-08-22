from fastapi import APIRouter
from pydantic import BaseModel
from app.services.ai_assistant import ai_assistant, AssistantResponse

router = APIRouter(prefix="/assistant", tags=["AI Assistant"])

class QueryRequest(BaseModel):
    query: str

@router.post("/query", response_model=AssistantResponse)
async def ask_assistant(req: QueryRequest):
    return await ai_assistant.process_query(req.query)
