# Task Management API Requirements

## Overview
Build a simple REST API for managing tasks. The system allows users to create, read, update, and delete their tasks.

## Functional Requirements
1. **User Management**:
    - Users can register with a username and password.
    - Users can login and receive a basic token or session.
2. **Task Management**:
    - Users can create a task with a `title` and `description`.
    - Users can list all their tasks.
    - Users can mark a task as completed.
    - Users can delete a task.
    - Users can update a task's title or description.
3. **Authorization**:
    - A user can only see and modify their own tasks.

## Non-Functional Requirements
1. The API should return JSON responses.
2. The backend code should be written in Python (Flask or FastAPI).
3. Ensure CORS is configured properly so the frontend can communicate with the backend.
4. The code should be testable and have basic unit tests.