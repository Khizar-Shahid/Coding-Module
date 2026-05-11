# HireSight AI - Coding Execution Module

This is a complete full-stack "Coding Execution Module" for the AI Interview Assessment System.

## Project Structure

- \`frontend/\`: Next.js frontend with Monaco Editor.
- \`backend/\`: FastAPI backend handling code execution using Docker.

## Tech Stack
- **Frontend**: Next.js (App Router), React, TypeScript, Tailwind CSS, Monaco Editor
- **Backend**: FastAPI, Python, psutil, js2py
- **Code Execution**: Native subprocess and library-based execution (No Docker required)

## Setup Instructions

### Prerequisites
1. Node.js (v18+)
2. Python (v3.10+)
3. Native Compilers (Optional: g++ for C++, java for Java)

### Backend Setup

1. Open a terminal and navigate to the \`backend\` directory:
   \`\`\`bash
   cd backend
   \`\`\`
2. Create a virtual environment and activate it (optional but recommended):
   \`\`\`bash
   python -m venv venv
   source venv/bin/activate  # On Windows: venv\Scripts\activate
   ```
3. Install the required Python packages:
   ```bash
   pip install -r requirements.txt
   ```
4. **Native Compilers (Optional)**:
   If you want to run C++ or Java code, ensure you have `g++` and `java`/`javac` installed and available in your PATH. Python and JavaScript (via Node.js or js2py) are handled automatically.
5. Start the FastAPI server:
   ```bash
   python main.py
   # Or using uvicorn: uvicorn main:app --reload --host 0.0.0.0 --port 8000
   ```
   The API will run on `http://localhost:8000`.

### Frontend Setup

1. Open a new terminal and navigate to the `frontend` directory:
   ```bash
   cd frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the Next.js development server:
   ```bash
   npm run dev
   ```
4. Open your browser and visit `http://localhost:3000`.

## How it works
1. **Frontend to Backend**: The Next.js frontend connects to the FastAPI backend using Axios. When you click "Run Code", the frontend sends a POST request to `/execute` with the chosen language and code.
2. **Native Execution**: The backend receives the request and creates a temporary file. It then executes the code using the host's native interpreters (Python, Node.js) or compiled binaries (g++, Java). It captures the output and cleans up the temporary files. Resource limits (time and memory) are monitored using the `psutil` library.

## API Endpoints

  - Response: \`{"output": "Hello\\n", "error": "", "execution_time": "0.12s"}\`
- \`POST /submit\` - Submit code (Mock implementation)

## Important Notes
- The Docker container does not have network access, preventing malicious code from making external API calls.
- Memory and execution time limits are enforced to avoid infinite loops and memory leaks.
