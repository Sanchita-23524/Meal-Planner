# 🚀 Deployment Guide: Zero-Point Planner

Complete step-by-step guide to deploy **Frontend** to GitHub Pages and **Backend** to Render/Railway for FREE.

---

## Table of Contents
1. [Prerequisites](#prerequisites)
2. [Frontend Deployment (GitHub Pages)](#frontend-deployment-github-pages)
3. [Backend Deployment (Render)](#backend-deployment-render)
4. [Environment Setup](#environment-setup)
5. [Testing Live](#testing-live)
6. [Troubleshooting](#troubleshooting)

---

## Prerequisites

### Required
- GitHub account (free)
- Render or Railway account (free tier available)
- OpenAI API key (free $5 trial credits available)
- Your local repository pushed to GitHub

### Get API Keys
**OpenAI** → https://platform.openai.com/api-keys
- Free trial: $5 credits (enough for ~100 meal plan generations)
- Pay-as-you-go after: ~$0.002 per meal plan

---

## Frontend Deployment: GitHub Pages

### Step 1: Prepare Repository Structure

Ensure your GitHub repo has this structure:
```
zero-point-planner/
├── frontend/           (Vite React app)
├── backend/            (FastAPI app)
├── README.md
└── .gitignore
```

### Step 2: Build Frontend

```bash
cd frontend
npm install
npm run build
```

This creates a `dist/` folder with production-ready HTML/CSS/JS.

### Step 3: Create GitHub Pages Branch

```bash
# Create an empty 'gh-pages' branch
git checkout --orphan gh-pages
git rm -rf .

# Create placeholder
echo "# Deploying..." > index.html
git add index.html
git commit -m "Initial gh-pages"
git push origin gh-pages

# Switch back to main
git checkout main
```

### Step 4: Configure GitHub Pages

1. Go to GitHub repo → **Settings** → **Pages**
2. Source: `gh-pages` branch
3. Save

### Step 5: Auto-Deploy with GitHub Actions

Create `.github/workflows/deploy.yml`:

```yaml
name: Deploy Frontend

on:
  push:
    branches: [main]
    paths: ['frontend/**']

jobs:
  build-and-deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      
      - uses: actions/setup-node@v3
        with:
          node-version: '18'
      
      - name: Build
        run: |
          cd frontend
          npm install
          npm run build
      
      - name: Deploy to GitHub Pages
        uses: peaceiris/actions-gh-pages@v3
        with:
          github_token: ${{ secrets.GITHUB_TOKEN }}
          publish_dir: ./frontend/dist
```

Push this file and it will auto-deploy on every `main` branch push! ✨

### Step 6: Access Frontend

Your app is live at:
```
https://yourusername.github.io/zero-point-planner
```

---

## Backend Deployment: Render (FREE)

### Step 1: Create Render Account
1. Go to https://render.com
2. Sign up with GitHub
3. Click **Create New** → **Web Service**

### Step 2: Configure Web Service

**Connect Repository:**
- Select your GitHub account
- Choose `zero-point-planner` repo
- Click **Connect**

**Service Settings:**
- Name: `zero-point-planner-api`
- Environment: `Python 3.10`
- Region: Closest to you
- Build Command: `pip install -r requirements.txt`
- Start Command: `uvicorn main:app --host 0.0.0.0 --port $PORT`
- Instance Type: **Free** ($0/month)

**Environment Variables** (click "Add Secret"):
```
OPENAI_API_KEY = sk-your-key-here
```

### Step 3: Deploy

Click **Create Web Service** and wait 3-5 minutes.

Your API will be live at:
```
https://zero-point-planner-api.onrender.com
```

### Step 4: Update Frontend API URL

In `frontend/vite.config.js`, update:
```javascript
proxy: {
  '/api': {
    target: 'https://zero-point-planner-api.onrender.com',
    changeOrigin: true,
    rewrite: (path) => path.replace(/^\/api/, ''),
  },
}
```

Or set in production environment:
```javascript
const API_BASE_URL = process.env.REACT_APP_API_URL || 'https://zero-point-planner-api.onrender.com'
```

---

## Backend Deployment: Railway (Alternative)

### Step 1: Create Railway Account
1. Go to https://railway.app
2. Sign up with GitHub
3. Create new project → **Deploy from GitHub repo**

### Step 2: Configure
- Select repository
- Railway auto-detects Python + FastAPI
- Set environment variable: `OPENAI_API_KEY=sk-...`
- Deploy!

Your backend URL:
```
https://zero-point-planner-yourrandomid.railway.app
```

---

## Testing Live Deployment

### Test Backend API

```bash
# Using curl
curl -X POST https://zero-point-planner-api.onrender.com/plan \
  -H "Content-Type: application/json" \
  -d '{
    "expiring_ingredients": "milk expiring tomorrow, potatoes",
    "pantry_items": "eggs, rice, oil, salt",
    "dietary_preferences": "vegetarian",
    "servings": 2
  }'
```

Should return JSON meal plan in 5-10 seconds.

### Test Frontend

Visit: `https://yourusername.github.io/zero-point-planner`

1. Enter test ingredients
2. Click "Generate Plan"
3. Should fetch from live backend API

---

## Environment Setup

### Production Secrets

**Never** commit `.env` with real API keys!

**GitHub Secrets** (for CI/CD):
1. Go to repo → **Settings** → **Secrets and variables** → **Actions**
2. Add `OPENAI_API_KEY` with your key
3. Update workflow to use: `${{ secrets.OPENAI_API_KEY }}`

**Render Secrets**:
1. In Render dashboard → Web Service → **Environment**
2. Add `OPENAI_API_KEY`
3. Render encrypts and auto-loads into service

---

## Custom Domain (Optional)

### Bind GitHub Pages to Custom Domain

1. Buy domain (Namecheap, GoDaddy, etc.)
2. Create `CNAME` file in `frontend/public/`:
   ```
   yourdomain.com
   ```
3. In GitHub repo → Settings → Pages → Custom domain
4. Point DNS to GitHub:
   ```
   A       185.199.108.153
   A       185.199.109.153
   A       185.199.110.153
   A       185.199.111.153
   ```
5. Wait 24h for DNS propagation ✨

### Bind Render API to Custom Domain

1. In Render dashboard → Web Service → Settings
2. Custom Domains → Add domain
3. Follow DNS setup (CNAME pointing to Render's servers)

---

## Production Checklist

- [ ] Frontend building without errors (`npm run build`)
- [ ] Backend has valid OpenAI API key set
- [ ] CORS enabled for frontend domain
- [ ] GitHub Actions workflow configured
- [ ] Render/Railway env variables set
- [ ] Tested live API endpoint
- [ ] Frontend API URL points to live backend
- [ ] Git history cleaned (no committed .env files)
- [ ] README updated with live links
- [ ] SSL/HTTPS enabled (automatic on GitHub Pages & Render)

---

## Monitoring & Maintenance

### Check Render Logs
```
Dashboard → Web Service → Logs
```

Look for:
- ✅ `Application startup complete` = running
- ❌ `OpenAI API Error` = check OPENAI_API_KEY
- ❌ `Port already in use` = Render issue, restart service

### Monitor API Usage
Visit: `https://platform.openai.com/account/usage`

Free $5 credits = ~250 meals plans, then $0.002/request

---

## Troubleshooting

### "Backend connection failed"
- Check Render service is running: https://dashboard.render.com
- Verify `OPENAI_API_KEY` is set in Render secrets
- Test API manually: `curl https://your-api-url/health`

### "CORS error on frontend"
- Check `CORS_ORIGINS` in backend includes frontend domain
- Render/Railway should auto-enable CORS
- Update in code if needed:
  ```python
  allow_origins=["https://yourdomain.com", "http://localhost:5173"]
  ```

### "OpenAI API key invalid"
- Verify key at: https://platform.openai.com/api-keys
- Key should start with `sk-`
- Check for typos in Render secrets
- Test locally first before deploying

### "GitHub Pages not updating"
- Clear browser cache (Ctrl+Shift+Delete)
- Wait 5 minutes for GitHub Actions to complete
- Check Actions tab for build errors: https://github.com/yourusername/zero-point-planner/actions

### "Render service keeps restarting"
- Check logs for errors
- Verify Python version matches (`3.10` recommended)
- Ensure `requirements.txt` is in `backend/` folder
- Start Command must match: `uvicorn main:app --host 0.0.0.0`

---

## Scaling (When You Get Lots of Users)

### Frontend Scaling (Auto - Free)
GitHub Pages CDN auto-scales globally, no action needed ✅

### Backend Scaling
**Free tier limitations:**
- Render free: Auto-sleeps after 15 mins idle
- Railway free: 500 hours/month

**Upgrade for production:**
1. Render → Starter plan ($7/month) = always-on
2. Railway → $5/month for dedicated instance
3. Use paid OpenAI tier (~$10-50/month depending on usage)

**Estimated monthly cost:**
- Frontend: $0 (GitHub Pages)
- Backend: $7-12 (Render/Railway)
- AI API: $10-30 (OpenAI)
- **Total: ~$20-40/month** for moderate usage

---

## Next Steps

1. **Test locally:**
   ```bash
   npm run dev          # Terminal 1: Frontend
   uvicorn main:app --reload  # Terminal 2: Backend
   ```

2. **Push to GitHub:**
   ```bash
   git add .
   git commit -m "v1.0 Zero-Point Planner ready for deployment"
   git push origin main
   ```

3. **Deploy:**
   - GitHub Actions auto-deploys frontend
   - Render auto-deploys backend on GitHub push

4. **Share:**
   ```
   🌿 Live: https://yourusername.github.io/zero-point-planner
   API: https://zero-point-planner-api.onrender.com
   ```

---

## Support & Resources

- **Render Docs**: https://render.com/docs
- **GitHub Pages**: https://pages.github.com
- **OpenAI API**: https://platform.openai.com/docs
- **FastAPI**: https://fastapi.tiangolo.com
- **React/Vite**: https://vitejs.dev

---

**Built with ❤️ for Hackathon 2024**

"Use what you have first. Plan smarter. Waste nothing." 🌿
