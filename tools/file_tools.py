"""
File management tools for CrewAI agents.
"""
try:
    from crewai.tools import tool
except ImportError:
    from langchain.tools import tool
import os

@tool("Read File")
def read_file(filepath: str) -> str:
    """Reads the contents of a file at the given filepath."""
    if not os.path.exists(filepath):
        return f"Error: File not found at {filepath}"
    try:
        with open(filepath, 'r', encoding='utf-8') as f:
            return f.read()
    except Exception as e:
        return f"Error reading file {filepath}: {str(e)}"

@tool("Write File")
def write_file(filepath: str, content: str) -> str:
    """Writes content to a file at the given filepath. Creates directories if they don't exist."""
    try:
        os.makedirs(os.path.dirname(os.path.abspath(filepath)), exist_ok=True)
        with open(filepath, 'w', encoding='utf-8') as f:
            f.write(content)
        return f"Successfully wrote to {filepath}"
    except Exception as e:
        return f"Error writing to file {filepath}: {str(e)}"

@tool("List Project Files")
def list_project_files(directory: str = "output/source") -> str:
    """Lists all files in the given directory and its subdirectories."""
    if not os.path.exists(directory):
        return f"Directory {directory} does not exist yet."
    
    file_paths = []
    for root, _, files in os.walk(directory):
        for file in files:
            file_paths.append(os.path.join(root, file))
            
    if not file_paths:
        return f"No files found in {directory}."
    
    return "\n".join(file_paths)
