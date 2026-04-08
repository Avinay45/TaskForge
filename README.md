# TaskForge

TaskForge is a simple, production-ready personal Task Management web application. It features a React (Vite) frontend and a Python (Flask + SQLite) backend with JWT authentication.

## Technical Architecture

### Backend Stack
- **Python / Flask**: Chosen for simplicity and clean, predictable execution. Organized using Flask Blueprints for strict module boundaries (auth vs tasks).
- **SQLite (via SQLAlchemy)**: A lightweight relational database that automatically creates tables on startup. Perfect for portable, simple projects. Includes foreign keys and cascade deletes to ensure integrity.
- **Authentication**: `Flask-JWT-Extended` and `werkzeug` for secure password hashing and JWT token vending. 

### Frontend Stack
- **React (Vite)**: Scaffolded via Vite for blazing fast development without heavy boilerplates.
- **Hooks & Context**: Uses standard functional components and Context API (`AuthContext`) exclusively. Redux was intentionally excluded to prioritize simplicity.
- **Axios**: Configured with interceptors to handle 401 Unauthorized errors (automatically logging out invalid sessions).
- **Strictly Minimal Styling**: Only pure CSS (`index.css`) was utilized. Frameworks like Tailwind or Bootstrap were omitted to align closely with the challenge's UI constraints.

## Assessment Evaluation Criteria

TaskForge hits all major evaluation alignment points requested:

1. **Clear Boundaries**: The separation of the React frontend from the Flask REST API ensures a clean interface structure. Inside Flask, Blueprints decouple concerns. Inside React, responsibilities are split between `AuthContext`, layouts, and dumb UI components.
2. **Interface Safety & Validation**: The backend restricts `enums` such as `priority` (`[low, medium, high]`) and `status` (`[todo, in-progress, done]`). Submitting invalid data throws clear JSON `400` errors preventing invalid states.
3. **Change Resilience**: The codebase relies on standard practices with no magic strings or excessive metaprogramming. Models implement `to_dict()` ensuring the JSON schema remains strictly decoupled from SQL attributes.
4. **Observability**: Clear and actionable HTTP status codes and API responses form the backbone of tracing issues on the client side.

## Trade-offs & Future Scalability

- **Database**: SQLite is phenomenal for portable execution and embedded scenarios but lacks high concurrency write throughput. Upgrading to **PostgreSQL** in the `config` URI is trivially easy using SQLAlchemy.
- **UI Frameworks**: Skipping UI systems like Tailwind required maintaining a custom `index.css`. For a large application, adopting a design system would be important.
- **Notifications**: Incorporating features like Due Date Reminders would require adopting a cron/task queue like `Celery`.

## AI Usage & Attribution

This solution was constructed systematically via an Agentic Pair-Programming methodology with an AI (Antigravity). Most boilerplate logic, design constraints, CSS styling, and project architecture layouts were generated autonomously under strict user-directed rules.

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
