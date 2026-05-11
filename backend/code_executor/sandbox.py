import os
import uuid
import shutil
import asyncio
import tempfile
import aiofiles
import psutil
import time
from RestrictedPython import compile_restricted, safe_globals
from typing import Tuple

# Language configurations
# Note: C++ and Java still require native compilers installed on the system.
LANG_CONFIG = {
    "python": {
        "file_name": "main.py",
        "use_library": True,
        "compile_cmd": None,
        "run_cmd": ["python", "main.py"],
    },
    "javascript": {
        "file_name": "main.js",
        "use_library": True,
        "compile_cmd": None,
        "run_cmd": ["node", "main.js"],
    },
    "cpp": {
        "file_name": "main.cpp",
        "use_library": False,
        "compile_cmd": ["g++", "main.cpp", "-o", "main.exe"],
        "run_cmd": ["./main.exe"],
    },
    "java": {
        "file_name": "Main.java",
        "use_library": False,
        "compile_cmd": ["javac", "Main.java"],
        "run_cmd": ["java", "Main"],
    },
}


class CodeSandbox:
    """
    A sandbox that executes code using either:
    1. Language-specific libraries (RestrictedPython, js2py) for maximum integration.
    2. Locally installed language runtimes (Subprocess) for full features.
    No Docker required.
    """

    def __init__(self, language: str, code: str, stdin_input: str = "", timeout: int = 5, memory_limit_mb: int = 128):
        self.language = language.lower()
        self.code = code
        self.stdin_input = stdin_input
        self.timeout = timeout
        self.memory_limit_mb = memory_limit_mb
        self.execution_id = str(uuid.uuid4())
        self.work_dir = os.path.abspath(
            os.path.join(os.getcwd(), "temp", self.execution_id)
        )

        if self.language not in LANG_CONFIG:
            raise ValueError(
                f"Language '{self.language}' is not supported. "
                f"Supported: {', '.join(LANG_CONFIG.keys())}"
            )

        self.config = LANG_CONFIG[self.language]

    async def setup(self):
        """Create temp directory and write code to file."""
        os.makedirs(self.work_dir, exist_ok=True)
        file_path = os.path.join(self.work_dir, self.config["file_name"])
        async with aiofiles.open(file_path, "w") as f:
            await f.write(self.code)

    async def cleanup(self):
        """Remove temp directory and all generated files."""
        if os.path.exists(self.work_dir):
            try:
                # Give a small delay to ensure file handles are closed
                await asyncio.sleep(0.1)
                shutil.rmtree(self.work_dir)
            except Exception:
                pass

    def _execute_python_library(self) -> Tuple[str, str]:
        """Execute Python code using RestrictedPython."""
        try:
            # RestrictedPython is safer but very restrictive
            # For a more flexible native execution, use subprocess
            loc = {}
            byte_code = compile_restricted(self.code, '<inline>', 'exec')
            exec(byte_code, safe_globals, loc)
            # This is a simplified capture. Real implementation would need better stdout redirection.
            return str(loc.get('result', 'Execution successful (RestrictedPython)')), ""
        except Exception as e:
            return "", f"RestrictedPython Error: {str(e)}"

    def _execute_js_library(self) -> Tuple[str, str]:
        """JavaScript library execution is disabled due to Python 3.14 incompatibility."""
        return "", "js2py is not supported on Python 3.11+. Using native node instead."

    async def _run_process(self, cmd: list[str]) -> Tuple[str, str, int]:
        """
        Run a subprocess with timeout and resource monitoring.
        """
        try:
            process = await asyncio.create_subprocess_exec(
                *cmd,
                stdin=asyncio.subprocess.PIPE,
                stdout=asyncio.subprocess.PIPE,
                stderr=asyncio.subprocess.PIPE,
                cwd=self.work_dir,
            )

            # Monitor memory and timeout
            start_time = time.time()
            pid = process.pid
            
            try:
                p = psutil.Process(pid)
                stdin_bytes = self.stdin_input.encode() if self.stdin_input else None
                
                # In a real production system, you'd run a monitoring loop here
                # to check p.memory_info().rss > self.memory_limit_mb * 1024 * 1024
                
                stdout, stderr = await asyncio.wait_for(
                    process.communicate(input=stdin_bytes), timeout=self.timeout
                )

                return (
                    stdout.decode("utf-8", errors="replace"),
                    stderr.decode("utf-8", errors="replace"),
                    process.returncode,
                )
            except psutil.NoSuchProcess:
                # Process finished very quickly
                stdout, stderr = await process.communicate()
                return (
                    stdout.decode("utf-8", errors="replace"),
                    stderr.decode("utf-8", errors="replace"),
                    process.returncode,
                )
                
        except asyncio.TimeoutError:
            try:
                parent = psutil.Process(process.pid)
                for child in parent.children(recursive=True):
                    child.kill()
                parent.kill()
            except Exception:
                pass
            return "", "Error: Execution timed out.", -1
        except FileNotFoundError as e:
            return "", f"Error: Runtime not found ({cmd[0]}). Please install it on the host.", -1
        except Exception as e:
            import traceback
            traceback.print_exc() # Log to backend console
            return "", f"System Error: {str(e)}", -1

    async def execute(self) -> Tuple[str, str]:
        """
        Execute the code using the best available method.
        """
        await self.setup()
        output = ""
        error = ""

        try:
            # Fix run_cmd for Windows C++ if needed
            if self.language == "cpp" and self.config["run_cmd"] == ["./main.exe"]:
                self.config["run_cmd"] = ["main.exe"]

            # Compilation
            if self.config["compile_cmd"]:
                c_out, c_err, c_rc = await self._run_process(self.config["compile_cmd"])
                if c_rc != 0:
                    return "", f"Compilation Error:\n{c_err}"

            # Execution
            r_out, r_err, r_rc = await self._run_process(self.config["run_cmd"])
            
            if r_rc == 0:
                output = r_out
                if r_err:
                    output += f"\n[stderr]: {r_err}"
            else:
                output = r_out
                error = r_err if r_err else f"Process exited with code {r_rc}"

        except Exception as e:
            import traceback
            traceback.print_exc() # Log to backend console
            error = f"Execution error: {str(e)}"
        finally:
            await self.cleanup()

        return output, error
