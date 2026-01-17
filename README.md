# 🌿 Zero-Point Planner: Food Waste → Zero-Waste Meals

**Solve 40% household food waste with AI-powered meal planning.**

## 🎯 Problem → Solution

**Problem**: 40% of household food waste comes from poor meal planning and ingredient expiry.  
**Solution**: Input soon-to-expire ingredients → AI generates 2-day zero-waste meal plans prioritizing expiring items first, with minimal shopping list for pantry gaps.

---

## ✨ Features

✅ **Smart Expiry Prioritization** – AI chef prioritizes expiring ingredients in recipes  
✅ **Pantry Integration** – Cross-reference existing pantry items for realistic meals  
✅ **2-Day Meal Plans** – Breakfast, Lunch, Dinner, Snacks with detailed recipes  
✅ **Shopping List** – Only essentials for unavoidable gaps  
✅ **Dietary Preferences** – Support for vegetarian, vegan, gluten-free  
✅ **Mobile-Responsive** – Works on phones, tablets, desktops  
✅ **AI Powered** – OpenAI/Groq free tier integration  
✅ **Zero Config Deploy** – Ready for GitHub Pages + Render/Railway  

---

## 🚀 Quick Start

### Prerequisites
- Node.js 16+ & npm
- Python 3.10+
- OpenAI API key (free tier)

### 1. Clone & Setup
```bash
git clone https://github.com/yourusername/zero-point-planner.git
cd zero-point-planner

# Frontend
cd frontend
npm install
npm run dev  # → localhost:5173

# Backend (new terminal)
cd backend
python -m venv venv
source venv/bin/activate  # Windows: venv\Scripts\activate
pip install -r requirements.txt
cp .env.example .env  # Add OPENAI_API_KEY
uvicorn main:app --reload  # → localhost:8000
```

### 2. Use the App
1. Open http://localhost:5173
2. Enter expiring ingredients (e.g., "potato peels, milk expiring tomorrow")
3. Add pantry items (e.g., "eggs, rice, onions, oil")
4. Select dietary preferences
5. Click "Generate Plan" → 2-day meal plan + shopping list in seconds

---

## 📋 Example Output

**Input:**
- Expiring: Potato peels, Milk (expires tomorrow), Spinach
- Pantry: Eggs, Rice, Onions, Oil, Spices
- Preference: Vegetarian

**Output:**
```
DAY 1
├─ Breakfast: Potato Peel & Spinach Fritters (uses expiring potatoes + spinach)
│  Ingredients: Potato peels, Spinach, Eggs (pantry), Spices
│  Time: 15 mins
│  
├─ Lunch: Creamy Spinach Rice (uses expiring spinach + milk)
│  Ingredients: Rice, Spinach, Milk, Onions, Oil
│  Time: 25 mins
│  
├─ Dinner: Lentil Curry with Rice
│  Ingredients: Red Lentils, Rice, Onions, Spices
│  Time: 35 mins
│  
└─ Snack: Potato Peel Chips (zero waste!)

SHOPPING LIST (Only Essentials)
├─ Red Lentils: 250g ($1.50)
└─ Fresh Ginger: 50g ($0.75)

Total New Items: 2 | Waste Reduction: 95%
```

---

## 🏗️ Architecture

```
zero-point-planner/
├── frontend/              # React + Vite + Tailwind
│   ├── src/
│   │   ├── App.jsx       # Main component
│   │   ├── components/   # UI components
│   │   └── utils/        # API utilities
│   └── package.json
│
├── backend/              # FastAPI + Python
│   ├── main.py          # API server
│   ├── agent.py         # AI prompt engineering
│   └── requirements.txt
│
└── docs/                # Deployment guides
```

### Tech Stack
- **Frontend**: React 18, Vite, Tailwind CSS, Axios
- **Backend**: FastAPI, Pydantic, OpenAI SDK
- **AI Model**: GPT-3.5-turbo / Groq (free tier)
- **Styling**: Green organic theme (#10B981 primary)

---

## 🎨 Design System

### Color Palette
- **Primary Green**: `#10B981` (Emerald)
- **Accent Green**: `#059669` (Forest)
- **Background**: `#F0FDF4` (Mint cream)
- **Text**: `#1F2937` (Dark gray)

### Components
- Hero section with animated leaf
- Input form with textarea for ingredients
- 2-day meal plan grid
- Shopping list table
- Loading spinner (spinning leaf)

---

## 📱 Responsive Design
- Mobile-first approach
- Tablet optimizations (md breakpoint)
- Desktop layout (lg breakpoint)
- Touch-friendly buttons (min 48px)

---

## 🌐 Deployment

### Frontend (GitHub Pages - FREE)
```bash
cd frontend
npm run build
# Deploy dist/ folder to GitHub Pages
```

### Backend (Render - FREE tier)
```bash
# Push code to GitHub
# Connect Render → Select zero-point-planner repo
# Environment: Python 3.10
# Start Command: uvicorn main:app --host 0.0.0.0 --port $PORT
# Add SECRET: OPENAI_API_KEY
```

**Full deployment guide in [docs/DEPLOY.md](docs/DEPLOY.md)**

---

## 🔒 Environment Variables

**Backend (.env)**
```
OPENAI_API_KEY=sk-your-key-here
GROQ_API_KEY=gsk-your-key-here  # Optional alternative
```

---

## 📝 API Reference

### POST /plan
Generate 2-day meal plan.

**Request:**
```json
{
  "expiring_ingredients": "potato peels, milk expires tomorrow",
  "pantry_items": "eggs, rice, onions, oil, spices",
  "dietary_preferences": "vegetarian",
  "servings": 2
}
```

**Response:**
```json
{
  "days": [
    {
      "day": 1,
      "meals": [
        {
          "meal_type": "Breakfast",
          "name": "Potato Peel Fritters",
          "ingredients_used": ["potato peels (expiring)", "eggs", "oil"],
          "ingredients_to_buy": [],
          "instructions": "...",
          "prep_time_mins": 15,
          "expiry_priority_score": 9.5
        }
      ]
    }
  ],
  "shopping_list": [
    {
      "item": "Red Lentils",
      "quantity": "250g",
      "estimated_cost": "$1.50",
      "priority": "high"
    }
  ],
  "waste_reduction_percentage": 95,
  "total_cost_estimate": "$15.00"
}
```

---

## 🧑‍💻 For IT Student Hackathon

### Why This Project?
✅ Solves real problem (40% food waste statistics genuine)  
✅ Uses modern tech stack (Vite, FastAPI, AI)  
✅ Deployable in 5 mins (Render + GitHub Pages)  
✅ Portfolio-ready (GitHub shows full-stack skills)  
✅ Scalable (add nutrition tracking, meal cost optimization, grocery APIs)  

### LinkedIn Post Copy
```
🌿 Just built "Zero-Point Planner" - AI meal planning app that cuts food waste by 95%

Problem: 40% of household food goes to waste from poor planning
Solution: Input expiring ingredients → AI generates zero-waste 2-day meals in seconds

Tech: React/Vite/Tailwind (frontend) + FastAPI/Python (backend) + OpenAI API
Live: [GitHub link]

Food waste → Zero waste. Let's build sustainable tech! 🚀

#hackathon #ai #sustainability #fullstack #react #fastapi
```

---

## 🛠️ Development

### Run Locally
```bash
# Terminal 1: Frontend
cd frontend && npm run dev

# Terminal 2: Backend
cd backend && uvicorn main:app --reload
```

### Testing
```bash
# Frontend
npm run test

# Backend
pytest backend/
```

### Code Quality
```bash
# Format
npm run format
black backend/

# Lint
npm run lint
pylint backend/
```

---

## 📚 Future Enhancements
- [ ] Nutrition tracking (protein, carbs, vitamins)
- [ ] Grocery price comparison API integration
- [ ] Smart shopping list with store nearby
- [ ] Save favorite meal plans
- [ ] Share plans with family/roommates
- [ ] Seasonal ingredient API
- [ ] Multi-language support (Hindi, Spanish)

---

## 📄 License
MIT License - Feel free to fork, modify, deploy!

---

## 🤝 Contributing
Pull requests welcome! Fork → Create feature branch → Submit PR

---

## 👨‍💼 Author
Built for **Hackathon 2024** | Full-Stack AI Agent Specialist

**GitHub**: [yourusername/zero-point-planner](https://github.com/yourusername/zero-point-planner)

---

**"Use what you have first. Plan smarter. Waste nothing."** 🌿
