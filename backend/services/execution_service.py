from code_executor.sandbox import CodeSandbox

async def execute_code(language: str, code: str, stdin_input: str = "") -> tuple[str, str]:
    """
    Executes the code using the CodeSandbox (subprocess-based) and returns (output, error).
    No Docker required — uses locally installed language runtimes.
    """
    sandbox = CodeSandbox(language, code, stdin_input=stdin_input)
    return await sandbox.execute()
