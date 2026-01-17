#!/bin/bash
# Zero-Point Planner - Quick Start Script
# This script sets up and runs the entire application

set -e

echo "🌿 Zero-Point Planner - Quick Start"
echo "=================================="
echo ""

# Colors for output
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Check prerequisites
echo "📋 Checking prerequisites..."

if ! command -v node &> /dev/null; then
    echo "❌ Node.js not found. Install from https://nodejs.org"
    exit 1
fi

if ! command -v python3 &> /dev/null; then
    echo "❌ Python not found. Install from https://www.python.org"
    exit 1
fi

echo -e "${GREEN}✅ Node.js and Python found${NC}"
echo ""

# Frontend setup
echo "🎨 Setting up Frontend..."
cd frontend
npm install --legacy-peer-deps
echo -e "${GREEN}✅ Frontend dependencies installed${NC}"
cd ..
echo ""

# Backend setup
echo "🔧 Setting up Backend..."
cd backend

# Check if Python venv exists
if [ ! -d "venv" ]; then
    echo "📦 Creating Python virtual environment..."
    python3 -m venv venv
fi

# Activate venv
source venv/bin/activate || source venv/Scripts/activate

# Install dependencies
pip install --upgrade pip
pip install -r requirements.txt
echo -e "${GREEN}✅ Backend dependencies installed${NC}"

# Check for .env file
if [ ! -f ".env" ]; then
    echo -e "${YELLOW}⚠️  .env file not found${NC}"
    cp .env.example .env
    echo "📝 Created .env from .env.example"
    echo "   IMPORTANT: Edit .env and add your OPENAI_API_KEY"
fi

cd ..
echo ""

# Summary
echo "=================================="
echo -e "${GREEN}✅ Setup Complete!${NC}"
echo "=================================="
echo ""
echo "🚀 To start the application, run in separate terminals:"
echo ""
echo "Terminal 1 (Frontend):"
echo "  cd frontend && npm run dev"
echo "  → Open http://localhost:5173"
echo ""
echo "Terminal 2 (Backend):"
echo "  cd backend && source venv/bin/activate && uvicorn main:app --reload"
echo "  → API at http://localhost:8000"
echo ""
echo -e "${YELLOW}📌 IMPORTANT:${NC}"
echo "  1. Edit backend/.env with your OPENAI_API_KEY"
echo "  2. Get free key: https://platform.openai.com/api-keys"
echo ""
