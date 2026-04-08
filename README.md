# TaskForge

TaskForge is a simple, production-ready personal Task Management web application. It features a React (Vite) frontend and a Python (Flask + SQLite) backend with JWT authentication.

## Features

- **Secure Authentication**: JWT-based login and registration.
- **Task Management**: Full CRUD operations for tasks (Create, Read, Update, Delete).
- **Dashboard Tracking**: View task statistics and filter tasks by status and priority.
- **Responsive UI**: Modern, clean design built with vanilla CSS.
- **RESTful API**: Robust Flask backend with strict data validation using SQLAlchemy.

## System Architecture

TaskForge follows a clean **three-tier monorepo architecture**. This design ensures clear boundaries between layers, simplicity, and high change resilience.

```text
+-------------------------------------------------+
| Frontend (React)                                |
|                                                 |
|  [User Browser]                                 |
|        |                                        |
|        v                                        |
|  [React App (Vite)]                             |
|        |                                        |
|        +--> [Components: Login, Register...]    |
|        |                                        |
|        +--> [AuthContext + Axios]               |
+-------------------------------------------------+
                         |
                   HTTP + JWT
                         |
                         v
+-------------------------------------------------+
| Backend (Flask)                                 |
|                                                 |
|  [Flask API Server]                             |
|        |                                        |
|        +--> [Auth Blueprint]                    |
|        |                                        |
|        +--> [Tasks Blueprint]                   |
|        |                                        |
|        +--> [SQLAlchemy Models]                 |
+-------------------------------------------------+
                         |
                         v
+-------------------------------------------------+
| Database                                        |
|                                                 |
|  [(SQLite)]                                     |
+-------------------------------------------------+
```

### Backend Stack
- **Python / Flask**: Chosen for simplicity and clean, predictable execution. Organized using Flask Blueprints for strict module boundaries (auth vs tasks).
- **SQLite (via SQLAlchemy)**: A lightweight relational database that automatically creates tables on startup. Perfect for portable, simple projects. Includes foreign keys and cascade deletes to ensure integrity.
- **Authentication**: `Flask-JWT-Extended` and `werkzeug` for secure password hashing and JWT token vending. 

### Frontend Stack
- **React (Vite)**: Scaffolded via Vite for blazing fast development without heavy boilerplates.
- **Hooks & Context**: Uses standard functional components and Context API (`AuthContext`) exclusively. Redux was intentionally excluded to prioritize simplicity.
- **Axios**: Configured with interceptors to handle 401 Unauthorized errors (automatically logging out invalid sessions).
- **Strictly Minimal Styling**: Only pure CSS (`index.css`) was utilized. Frameworks like Tailwind or Bootstrap were omitted to align closely with the challenge's UI constraints.

## Installation & Running

Ensure you have Python 3 and Node.js installed.

### 1. Start the Backend
```bash
cd backend
python -m venv venv
# On Windows: .\venv\Scripts\Activate.ps1
# On Mac/Linux: source venv/bin/activate
pip install -r requirements.txt

# Start the Flask API on port 5000
python run.py
```

### 2. Start the Frontend
In a new terminal window:
```bash
cd frontend
npm install
# Start the Vite Server on port 5173
npm run dev
```

### 3. Usage
Navigate to `http://localhost:5173/` in your browser. Register a test account and explore the dashboard!
