"""
Code inspection tools for CrewAI agents.
"""
try:
    from crewai.tools import tool
except ImportError:
    from langchain.tools import tool
import os
import re

@tool("Search Source Code")
def search_source_code(query: str, directory: str = "output/source") -> str:
    """Searches for a regex query in the source code files."""
    if not os.path.exists(directory):
        return f"Directory {directory} does not exist yet."
    
    results = []
    try:
        regex = re.compile(query)
    except re.error as e:
        return f"Invalid regex query '{query}': {str(e)}"

    for root, _, files in os.walk(directory):
        for file in files:
            filepath = os.path.join(root, file)
            # Skip likely binary or non-source files
            if filepath.endswith(('.pyc', '.png', '.jpg', '.jpeg', '.gif', '.zip', '.tar.gz')):
                continue
                
            try:
                with open(filepath, 'r', encoding='utf-8') as f:
                    for i, line in enumerate(f):
                        if regex.search(line):
                            results.append(f"{filepath}:{i+1}: {line.strip()}")
            except Exception:
                pass # Ignore files we can't read as text
                
    if not results:
        return f"No matches found for '{query}' in {directory}."
    
    return "\n".join(results)
