# AI Guidance: Prompting Rules & Coding Standards

This document outlines the strict constraints and coding standards required for the TaskForge project. Adhere to these rules meticulously when generating code for this repository.

## 1. Core Philosophy: Clarity over Cleverness
- **Simplicity**: Write code that is simple, readable, and predictable.
- **No Global State**: Avoid global state in both Python and React. Rely on proper dependency injection, context, and explicit data passing.
- **Type Hints**: Use type hints extensively in Python to document intent and improve developer experience.

## 2. Backend Constraints (Flask + SQLite)
- **Architecture**: Use Flask Blueprints to enforce clear module boundaries (e.g., `auth`, `tasks`).
- **Database**: Use SQLite via SQLAlchemy. Include automated database creation on startup.
- **Data Validation**: Enforce strict validation logic. Prevent invalid states (e.g., priority must be one of `['low', 'medium', 'high']`, status must be one of `['todo', 'in-progress', 'done']`).
- **Data Serialization**: All SQLAlchemy models must implement a `to_dict()` method for safe and consistent JSON responses.
- **Authentication**: Use `Flask-JWT-Extended` for securing routes. Passwords must be hashed using `werkzeug.security`.
- **Integrity**: Configure foreign keys and cascade deletes (e.g., deleting a user deletes their tasks).
- **Error Handling**: Provide clear error messages with appropriate HTTP status codes and structured JSON responses.

## 3. Frontend Constraints (React + Vite)
- **Framework**: Use React with Vite.
- **Components**: Functional components only. No class components. Code should be clean and modular.
- **State Management**: Use React Context API (e.g., `AuthContext`) for global state like authentication. NO Redux.
- **API Communication**: Use Axios for API calls.
- **Auth Flow**: Store the JWT token securely (e.g., localStorage). Implement interceptors or hooks to automatically log out on 401 Unauthorized responses.
- **Routing**: Protected routes should redirect unauthenticated users to the Login page. 

## 4. UI/UX & Styling
- **Styling**: Use minimal CSS or inline styles. DO NOT use heavy frameworks like Tailwind, Bootstrap, or Material-UI. Focus on a clean, modern, but simple layout.
- **Dashboard**: Must include a task list, filtering capability (by status/priority), and basic statistics (e.g., counts of tasks per status).

## 5. Security & Network
- **CORS**: Properly configure CORS on the backend to accept requests precisely from `http://localhost:5173`.
- **Protected Routes**: Ensure all task-related endpoints are protected and validate the user's identity.

## 6. Evaluation Alignment
- **Interface Safety**: Validate boundaries.
- **Change Resilience**: Loose coupling between components.
- **Observability**: Good error handling to know what failed.
- **Structure**: Strictly follow the predefined repository structure without deviations.
