"""
Test execution tools for CrewAI agents.
"""
try:
    from crewai.tools import tool
except ImportError:
    from langchain.tools import tool
import subprocess
import os

@tool("Execute Tests")
def execute_tests(command: str = "pytest", directory: str = "output/source") -> str:
    """Executes a test command (like 'pytest' or 'python -m unittest') in the specified directory."""
    if not os.path.exists(directory):
        return f"Directory {directory} does not exist yet."
    
    try:
        result = subprocess.run(
            command.split(), 
            cwd=directory,
            capture_output=True,
            text=True,
            timeout=60 # Prevent infinite loops
        )
        output = f"Command: {command}\nExit Code: {result.returncode}\n"
        if result.stdout:
            output += f"\nSTDOUT:\n{result.stdout}"
        if result.stderr:
            output += f"\nSTDERR:\n{result.stderr}"
        return output
    except FileNotFoundError:
        return f"Test command '{command}' not found. Make sure the testing framework is installed."
    except subprocess.TimeoutExpired:
        return f"Test execution timed out after 60 seconds."
    except Exception as e:
        return f"Error executing tests: {str(e)}"
