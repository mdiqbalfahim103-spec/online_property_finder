#!/usr/bin/env bash
# ==============================================================================
# Corelogic — Unified Server Launcher
# Runs Django Backend (Port 8000) & React Vite Frontend (Port 5173) in one go!
# ==============================================================================

set -e

# Terminal colors
CYAN='\033[0;36m'
GREEN='\033[0;32m'
ORANGE='\033[0;33m'
RED='\033[0;31m'
BOLD='\033[1m'
NC='\033[0m' # No Color

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
cd "$ROOT_DIR"

echo -e "${ORANGE}${BOLD}"
echo "  ╔═══════════════════════════════════════════════════════════╗"
echo "  ║        CORELOGIC — ONLINE PROPERTY FINDER SYSTEM          ║"
echo "  ║            Unified Full-Stack Development Engine          ║"
echo "  ╚═══════════════════════════════════════════════════════════╝"
echo -e "${NC}"

# Find Python in .venv
if [ -f "$ROOT_DIR/.venv/bin/python" ]; then
    PYTHON_BIN="$ROOT_DIR/.venv/bin/python"
elif command -v python &> /dev/null; then
    PYTHON_BIN="python"
else
    echo -e "${RED}[ERROR] Python binary not found. Please install Python or set up .venv${NC}"
    exit 1
fi

# Function to kill child processes on exit
cleanup() {
    echo ""
    echo -e "${ORANGE}[STOPPING] Shutting down Corelogic services cleanly...${NC}"
    if [ -n "$DJANGO_PID" ]; then
        kill "$DJANGO_PID" 2>/dev/null || true
    fi
    if [ -n "$VITE_PID" ]; then
        kill "$VITE_PID" 2>/dev/null || true
    fi
    # Wait briefly for ports to release
    wait 2>/dev/null || true
    echo -e "${GREEN}[OK] Both Django and Vite stopped. Goodbye!${NC}"
    exit 0
}

# Trap signals for graceful exit
trap cleanup SIGINT SIGTERM EXIT

# 1. Start Django Backend Server
echo -e "${CYAN}[BACKEND] Starting Django REST Framework on http://127.0.0.1:8000/ ...${NC}"
$PYTHON_BIN manage.py runserver 127.0.0.1:8000 &
DJANGO_PID=$!

# Wait 1.5 seconds to let Django bind port
sleep 1.5

# 2. Start Vite React Frontend
echo -e "${GREEN}[FRONTEND] Starting Vite React UI on http://127.0.0.1:5173/ ...${NC}"
cd "$ROOT_DIR/frontend"
npm run dev -- --host 127.0.0.1 &
VITE_PID=$!

cd "$ROOT_DIR"

echo ""
echo -e "${BOLD}${GREEN}✔ Corelogic Full-Stack is running!${NC}"
echo -e "  ➜ ${BOLD}Frontend Web UI:${NC}    http://127.0.0.1:5173/"
echo -e "  ➜ ${BOLD}Backend REST API:${NC}   http://127.0.0.1:8000/api/"
echo -e "  ➜ ${BOLD}Django Admin Desk:${NC}  http://127.0.0.1:8000/admin/"
echo ""
echo -e "${ORANGE}Press [Ctrl+C] to stop both servers simultaneously.${NC}"
echo ""

# Wait for both processes
wait
