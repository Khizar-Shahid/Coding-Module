from pydantic import BaseModel

class ExecuteRequest(BaseModel):
    language: str
    code: str

class ExecuteResponse(BaseModel):
    output: str
    error: str
    execution_time: str

class SubmitRequest(BaseModel):
    language: str
    code: str
    question_id: int
