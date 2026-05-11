import os
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from routes import execute

app = FastAPI(title="HireSight AI - Code Execution Module")

# CORS Configuration
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # In production, specify frontend URL
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(execute.router)

@app.get("/health")
async def health_check():
    return {"status": "ok", "message": "Server is running smoothly."}

if __name__ == "__main__":
    import uvicorn
    uvicorn.run("main:app", host="0.0.0.0", port=8000, reload=True)
