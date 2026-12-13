# ReSellX Deployment Guide

This guide explains how to deploy both the frontend and backend of ReSellX.

## 🎯 Overview

ReSellX consists of two parts:
1. **Frontend**: React + Vite app (deployed on Vercel)
2. **Backend**: FastAPI + Python (needs separate deployment)

## 📦 Frontend Deployment (Vercel)

### Option 1: Deploy from GitHub (Recommended)

1. **Push to GitHub** (already done ✅)
   ```bash
   git push origin main
   ```

2. **Deploy on Vercel**
   - Go to [vercel.com](https://vercel.com)
   - Click "New Project"
   - Import repository: `shubham-intelligence/Resellx`
   - Vercel will auto-detect the Vite framework
   - **Important**: Add environment variable before deploying:
     - Key: `VITE_API_BASE_URL`
     - Value: Your backend URL (e.g., `https://your-backend.railway.app/api`)
   - Click "Deploy"

### Option 2: Deploy Pre-built

```bash
npm install
npm run build
```

Then deploy the `dist/` folder to any static hosting (Vercel, Netlify, Cloudflare Pages).

## 🐍 Backend Deployment Options

The backend **must** be deployed separately. Choose one:

### Option 1: Railway (Recommended - Easy)

1. **Create account** at [railway.app](https://railway.app)

2. **Create New Project** → Deploy from GitHub

3. **Select repository**: `shubham-intelligence/Resellx`

4. **Configure**:
   - Root Directory: `backend`
   - Build Command: `pip install -r requirements.txt`
   - Start Command: `python -m uvicorn app.main:app --host 0.0.0.0 --port $PORT`

5. **Add Environment Variables**:
   ```env
   DATABASE_URL=postgresql://...  (Railway provides this)
   JWT_SECRET_KEY=your-secure-random-32-char-secret
   CORS_ORIGINS=https://your-vercel-app.vercel.app
   ```

6. **Deploy** - Railway will provide a URL like `https://your-app.railway.app`

7. **Update Frontend**:
   - Go to your Vercel project → Settings → Environment Variables
   - Set `VITE_API_BASE_URL` to `https://your-app.railway.app/api`
   - Redeploy frontend

### Option 2: Render

1. **Create account** at [render.com](https://render.com)

2. **New Web Service** → Connect GitHub repository

3. **Configure**:
   - Root Directory: `backend`
   - Environment: Python 3.12
   - Build Command: `pip install -r requirements.txt`
   - Start Command: `uvicorn app.main:app --host 0.0.0.0 --port $PORT`

4. **Add Environment Variables** (same as Railway)

5. **Create PostgreSQL Database** (Render provides this)

6. **Deploy**

### Option 3: Fly.io

1. **Install Fly CLI**
   ```bash
   curl -L https://fly.io/install.sh | sh
   ```

2. **Login**
   ```bash
   fly auth login
   ```

3. **Create Fly.toml** in `backend/` folder:
   ```toml
   app = "resellx-backend"
   primary_region = "sin"

   [build]
     builder = "paketobuildpacks/builder:base"

   [http_service]
     internal_port = 8000
     force_https = true

   [[services]]
     http_checks = []
     internal_port = 8000
     protocol = "tcp"

   [[services.ports]]
     handlers = ["http"]
     port = 80

   [[services.ports]]
     handlers = ["tls", "http"]
     port = 443
   ```

4. **Deploy**
   ```bash
   cd backend
   fly launch
   fly deploy
   ```

5. **Set environment variables**
   ```bash
   fly secrets set JWT_SECRET_KEY=your-secret
   fly secrets set DATABASE_URL=postgresql://...
   ```

### Option 4: DigitalOcean App Platform

1. Create a new app from GitHub
2. Select `backend` folder
3. Configure Python 3.12 environment
4. Add PostgreSQL database
5. Set environment variables
6. Deploy

## 🔗 Connect Frontend to Backend

After backend deployment:

1. **Get backend URL** (e.g., `https://resellx-backend.railway.app`)

2. **Update Vercel environment variable**:
   - Vercel Dashboard → Your Project → Settings → Environment Variables
   - Add/Update: `VITE_API_BASE_URL` = `https://your-backend-url.com/api`
   - Redeploy frontend

3. **Test the connection**:
   - Visit your Vercel URL
   - Try to log in with demo credentials:
     - Mobile: `9835100001` or Email: `buyer.demo@resellx.in`
     - Password: `Buyer@ReSellX2026`

## 🗄️ Database Setup

Your backend needs a PostgreSQL database:

### Railway
- Automatically provisions PostgreSQL
- Sets `DATABASE_URL` automatically

### Render
- Add PostgreSQL database from dashboard
- Copy connection string to `DATABASE_URL`

### Fly.io
```bash
fly postgres create
fly postgres attach your-postgres-app
```

### After Database Setup

Run migrations and seed data:

```bash
# SSH into your deployed backend or run locally then push
cd backend
python -m alembic upgrade head
python seed.py
```

## ✅ Verification Checklist

- [ ] Backend deployed and accessible
- [ ] Database connected and migrated
- [ ] Demo data seeded
- [ ] CORS configured with frontend URL
- [ ] Frontend `VITE_API_BASE_URL` set
- [ ] Frontend redeployed
- [ ] Login works
- [ ] Products load
- [ ] Cart functions work

## 🐛 Troubleshooting

### "Request failed (404)" on login
- **Cause**: Backend not deployed or VITE_API_BASE_URL not set
- **Fix**: Deploy backend and set environment variable

### CORS Error
- **Cause**: Backend CORS_ORIGINS doesn't include frontend URL
- **Fix**: Add Vercel URL to backend CORS_ORIGINS environment variable

### Database Connection Error
- **Cause**: DATABASE_URL not set or incorrect
- **Fix**: Check database connection string

### 502 Bad Gateway
- **Cause**: Backend not responding or crashed
- **Fix**: Check backend logs, ensure start command is correct

## 💡 Pro Tips

1. **Environment Variables**: Never commit secrets to git
2. **Database**: Use PostgreSQL in production (not SQLite)
3. **Monitoring**: Enable logging on your backend platform
4. **Scaling**: Most platforms auto-scale; monitor usage
5. **Security**: Use strong JWT_SECRET_KEY (32+ characters)

## 📱 Demo Mode (No Backend)

If you want to test the frontend without deploying the backend:

1. Don't set `VITE_API_BASE_URL`
2. The app will show an error but demonstrate the UI
3. Some features won't work (login, data fetching)

For a fully functional demo, deploy the backend!
