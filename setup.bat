@echo off
REM Zero-Point Planner - Quick Start Script (Windows)
REM This script sets up and runs the entire application

echo.
echo 🌿 Zero-Point Planner - Quick Start
echo ==================================
echo.

REM Check prerequisites
echo 📋 Checking prerequisites...

where /q node
if errorlevel 1 (
    echo ❌ Node.js not found. Install from https://nodejs.org
    exit /b 1
)

where /q python
if errorlevel 1 (
    echo ❌ Python not found. Install from https://www.python.org
    exit /b 1
)

echo ✅ Node.js and Python found
echo.

REM Frontend setup
echo 🎨 Setting up Frontend...
cd frontend
call npm install --legacy-peer-deps
echo ✅ Frontend dependencies installed
cd ..
echo.

REM Backend setup
echo 🔧 Setting up Backend...
cd backend

REM Check if Python venv exists
if not exist "venv" (
    echo 📦 Creating Python virtual environment...
    python -m venv venv
)

REM Activate venv
call venv\Scripts\activate.bat

REM Install dependencies
python -m pip install --upgrade pip
pip install -r requirements.txt
echo ✅ Backend dependencies installed

REM Check for .env file
if not exist ".env" (
    echo ⚠️  .env file not found
    copy .env.example .env
    echo 📝 Created .env from .env.example
    echo    IMPORTANT: Edit .env and add your OPENAI_API_KEY
)

cd ..
echo.

REM Summary
echo ==================================
echo ✅ Setup Complete!
echo ==================================
echo.
echo 🚀 To start the application, run in separate terminals:
echo.
echo Terminal 1 (Frontend^):
echo   cd frontend ^&^& npm run dev
echo   → Open http://localhost:5173
echo.
echo Terminal 2 (Backend^):
echo   cd backend
echo   venv\Scripts\activate.bat
echo   uvicorn main:app --reload
echo   → API at http://localhost:8000
echo.
echo 📌 IMPORTANT:
echo   1. Edit backend\.env with your OPENAI_API_KEY
echo   2. Get free key: https://platform.openai.com/api-keys
echo.
pause
