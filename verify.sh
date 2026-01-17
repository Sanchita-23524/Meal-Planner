#!/bin/bash
# Zero-Point Planner - Project Verification Script
# Verifies all files exist and project structure is complete

echo "🔍 Zero-Point Planner - Project Verification"
echo "=============================================="
echo ""

# Colors
GREEN='\033[0;32m'
RED='\033[0;31m'
YELLOW='\033[1;33m'
NC='\033[0m'

# Counters
TOTAL=0
FOUND=0

# Function to check file
check_file() {
    TOTAL=$((TOTAL+1))
    if [ -f "$1" ]; then
        echo -e "${GREEN}✅${NC} $1"
        FOUND=$((FOUND+1))
    else
        echo -e "${RED}❌${NC} $1"
    fi
}

# Function to check directory
check_dir() {
    TOTAL=$((TOTAL+1))
    if [ -d "$1" ]; then
        echo -e "${GREEN}✅${NC} $1/"
        FOUND=$((FOUND+1))
    else
        echo -e "${RED}❌${NC} $1/"
    fi
}

echo "📋 Checking root files..."
check_file "README.md"
check_file ".gitignore"
check_file "QUICKSTART.md"
check_file "PORTFOLIO_GUIDE.md"
check_file "BUILD_SUMMARY.md"
check_file "setup.sh"
check_file "setup.bat"
echo ""

echo "📁 Checking directory structure..."
check_dir "frontend"
check_dir "backend"
check_dir "docs"
check_dir ".github"
check_dir ".github/workflows"
echo ""

echo "🎨 Checking frontend files..."
check_file "frontend/package.json"
check_file "frontend/index.html"
check_file "frontend/vite.config.js"
check_file "frontend/tailwind.config.js"
check_file "frontend/postcss.config.js"
check_file "frontend/.eslintrc.json"
check_file "frontend/.prettierrc"
check_dir "frontend/src"
check_file "frontend/src/main.jsx"
check_file "frontend/src/App.jsx"
check_file "frontend/src/App.css"
check_file "frontend/src/index.css"
check_dir "frontend/src/components"
check_file "frontend/src/components/InputForm.jsx"
check_file "frontend/src/components/MealPlan.jsx"
check_file "frontend/src/components/LoadingSpinner.jsx"
check_dir "frontend/src/utils"
check_file "frontend/src/utils/api.js"
echo ""

echo "🔧 Checking backend files..."
check_file "backend/requirements.txt"
check_file "backend/main.py"
check_file "backend/agent.py"
check_file "backend/.env.example"
echo ""

echo "📚 Checking documentation..."
check_file "docs/DEPLOY.md"
echo ""

echo "⚙️  Checking CI/CD..."
check_file ".github/workflows/deploy.yml"
check_file ".editorconfig"
echo ""

# Summary
echo "=============================================="
echo "📊 Verification Summary"
echo "=============================================="
PERCENTAGE=$((FOUND * 100 / TOTAL))
echo -e "Files Found: ${GREEN}$FOUND${NC} / $TOTAL ($PERCENTAGE%)"
echo ""

if [ $FOUND -eq $TOTAL ]; then
    echo -e "${GREEN}✨ All files present! Project structure is complete.${NC}"
    echo ""
    echo "🚀 Next steps:"
    echo "  1. cd frontend && npm install"
    echo "  2. cd backend && pip install -r requirements.txt"
    echo "  3. Edit backend/.env with OPENAI_API_KEY"
    echo "  4. npm run dev (Terminal 1)"
    echo "  5. uvicorn main:app --reload (Terminal 2)"
    exit 0
else
    echo -e "${RED}⚠️  Some files are missing!${NC}"
    echo "Please check the output above for missing files."
    exit 1
fi
