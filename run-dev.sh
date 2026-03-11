#!/bin/bash

# Script to run both frontend and backend for EmpathLink

#!/bin/bash

# Script to run both frontend and backend for EmpathLink

# Get the directory where this script is located
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

# Start Backend
echo "Starting Backend..."
cd "$SCRIPT_DIR/backend"

# Check if virtual environment exists
if [ -d "venv" ] && [ -f "venv/bin/activate" ]; then
    echo "Using virtual environment: $SCRIPT_DIR/backend/venv"
    source venv/bin/activate
    uvicorn app.main:app --reload --port 8000 &
else
    echo "Virtual environment not found. Please run: python3.11 -m venv backend/venv && ./backend/venv/bin/pip install -r backend/requirements.txt"
    exit 1
fi

BACKEND_PID=$!

# Start Frontend
echo "Starting Frontend..."
cd "$SCRIPT_DIR/frontend"

if [ -d "node_modules" ]; then
    npm run dev -- --port 5173 &
else
    echo "Frontend dependencies not installed. Please run: cd frontend && npm install"
    exit 1
fi

FRONTEND_PID=$!

echo "EmpathLink is running!"
echo "Frontend: http://localhost:5173"
echo "Backend: http://localhost:8000"

# Handle shutdown
trap "kill $BACKEND_PID $FRONTEND_PID; exit" INT TERM
wait
