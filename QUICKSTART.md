# Zero-Point Planner - Getting Started Guide

## 🎯 5-Minute Quick Start

### For Linux/Mac:
```bash
# Clone & navigate
git clone https://github.com/yourusername/zero-point-planner.git
cd zero-point-planner

# Run setup script
chmod +x setup.sh
./setup.sh

# Terminal 1: Frontend
cd frontend && npm run dev

# Terminal 2: Backend
cd backend
source venv/bin/activate
uvicorn main:app --reload
```

### For Windows:
```bash
# Clone & navigate
git clone https://github.com/yourusername/zero-point-planner.git
cd zero-point-planner

# Run setup script
setup.bat

# Terminal 1: Frontend
cd frontend && npm run dev

# Terminal 2: Backend
cd backend
venv\Scripts\activate.bat
uvicorn main:app --reload
```

### Manual Setup:

**Frontend:**
```bash
cd frontend
npm install
npm run dev  # → localhost:5173
```

**Backend:**
```bash
cd backend
python -m venv venv
source venv/bin/activate  # Windows: venv\Scripts\activate
pip install -r requirements.txt
cp .env.example .env
# Edit .env and add your OPENAI_API_KEY
uvicorn main:app --reload  # → localhost:8000
```

---

## 🔑 Getting OpenAI API Key

1. Go to https://platform.openai.com/api-keys
2. Sign up or log in with GitHub
3. Click **Create new secret key**
4. Copy the key (starts with `sk-`)
5. Add to `backend/.env`:
   ```
   OPENAI_API_KEY=sk-your-key-here
   ```

**Free Credits:** $5 trial = ~250 meal plan generations

---

## 🧪 Testing

### Test Frontend
- Open http://localhost:5173
- Enter test ingredients
- Click "Generate Plan"

### Test Backend
```bash
curl -X POST http://localhost:8000/plan \
  -H "Content-Type: application/json" \
  -d '{
    "expiring_ingredients": "milk, potatoes, spinach",
    "pantry_items": "eggs, rice, oil, salt, spices",
    "dietary_preferences": "vegetarian",
    "servings": 2
  }'
```

---

## 📦 Project Structure

```
zero-point-planner/
├── frontend/                 # React + Vite + Tailwind UI
│   ├── src/
│   │   ├── App.jsx          # Main app component
│   │   ├── components/      # Reusable UI components
│   │   ├── utils/api.js     # Backend API calls
│   │   └── index.css        # Tailwind + custom styles
│   ├── package.json         # npm dependencies
│   ├── tailwind.config.js   # Green theme config
│   └── vite.config.js       # Build configuration
│
├── backend/                  # FastAPI + Python AI
│   ├── main.py              # FastAPI server
│   ├── agent.py             # AI prompt engineering
│   ├── requirements.txt      # Python dependencies
│   └── .env.example         # Environment template
│
├── docs/
│   └── DEPLOY.md            # Production deployment guide
│
├── README.md                 # Main documentation
├── .gitignore               # Git ignore rules
├── setup.sh / setup.bat     # Setup scripts
└── QUICKSTART.md            # This file
```

---

## 🐛 Troubleshooting

### "Cannot find module 'react'"
```bash
cd frontend && npm install
```

### "OpenAI API key not found"
```bash
cd backend
cp .env.example .env
# Edit .env with your actual key
```

### "Connection refused to localhost:8000"
Make sure backend is running:
```bash
cd backend && uvicorn main:app --reload
```

### "Port already in use"
Change port in `frontend/vite.config.js` or `backend` command:
```bash
# Frontend on 5174
npm run dev -- --port 5174

# Backend on 8001
uvicorn main:app --reload --port 8001
```

---

## 🚀 Deploy to Production

See [docs/DEPLOY.md](docs/DEPLOY.md) for complete deployment guide:
- Frontend → GitHub Pages (FREE)
- Backend → Render or Railway (FREE tier)

---

## 💡 Features Overview

### Input Form
- Expiring ingredients (priority)
- Pantry items (available)
- Dietary preferences (vegetarian, vegan, etc)
- Servings count

### AI Meal Planner
- Generates 2-day meal plans
- Prioritizes expiring ingredients first (70%+ usage)
- Includes recipes, prep times, ingredients
- Lists only essential shopping items

### Output Display
- Beautiful meal cards with recipes
- Shopping list with costs
- Waste reduction percentage
- Print-friendly layout

---

## 🎨 Customization

### Change Colors
Edit `frontend/tailwind.config.js`:
```javascript
colors: {
  primary: '#10B981',  // Emerald
  accent: '#059669',   // Forest green
}
```

### Change AI Model
Edit `backend/main.py`:
```python
model="gpt-3.5-turbo"  # Change to gpt-4, etc
```

### Add Dietary Restrictions
Edit `frontend/src/components/InputForm.jsx` and `backend/main.py` prompt

---

## 📚 Documentation

- **Frontend**: React 18, Vite, Tailwind CSS
- **Backend**: FastAPI, Pydantic, OpenAI SDK
- **AI**: GPT-3.5-turbo prompt engineering
- **Deployment**: GitHub Pages + Render
- **Version**: 1.0.0

---

## 🤝 Contributing

1. Fork the repo
2. Create feature branch: `git checkout -b feature/amazing-feature`
3. Commit: `git commit -m 'Add amazing feature'`
4. Push: `git push origin feature/amazing-feature`
5. Create Pull Request

---

## 📄 License

MIT License - Feel free to use for your hackathon!

---

## 🆘 Need Help?

- Check backend logs: `backend/logs/`
- API docs: http://localhost:8000/docs (Swagger)
- GitHub Issues: Create issue in repository
- Email: support@zeropoint.dev

---

**Happy cooking! 🍳 Let's reduce food waste together.** 🌿
