from fastapi import APIRouter, HTTPException
from models.schemas import ExecuteRequest, ExecuteResponse, SubmitRequest
from services.execution_service import execute_code
import time

router = APIRouter()

@router.post("/execute", response_model=ExecuteResponse)
async def run_code(request: ExecuteRequest):
    try:
        start_time = time.time()
        output, error = await execute_code(request.language, request.code)
        end_time = time.time()
        
        execution_time = f"{(end_time - start_time):.2f}s"
        
        return ExecuteResponse(
            output=output,
            error=error,
            execution_time=execution_time
        )
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@router.post("/submit")
async def submit_code(request: SubmitRequest):
    # Here you would typically validate against hidden test cases
    # and store the result in a database.
    # For now, we will just execute and return a dummy success if no errors.
    try:
        output, error = await execute_code(request.language, request.code)
        if error:
            return {"status": "failed", "message": "Code execution failed", "error": error}
        
        return {"status": "success", "message": "Submission successful!", "output": output}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
