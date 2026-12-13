# 🏆 HACKATHON DEPLOYMENT GUIDE - ReSellX

## ⚡ 15-Minute Complete Deployment for Hackathon Submission

This guide will get your complete ReSellX marketplace live and demo-ready in 15 minutes!

---

## 📋 What You'll Deploy

✅ **Full-Stack Marketplace Application**
- Frontend: React + TypeScript + Vite
- Backend: Python FastAPI + PostgreSQL
- Authentication: JWT + Argon2
- Features: Products, Cart, Orders, Seller/Admin Dashboards
- AI: Smart Pricing & Buyer Matching

---

## 🚀 PART 1: Backend Deployment (Railway) - 8 Minutes

### Step 1: Create Railway Account (1 min)

1. Go to **https://railway.app**
2. Click **"Login with GitHub"**
3. Authorize Railway to access your repositories

### Step 2: Create New Project (1 min)

1. Click **"New Project"**
2. Select **"Deploy from GitHub repo"**
3. Search and select: **`shubham-intelligence/Resellx`**
4. Railway will analyze your repository

### Step 3: Configure Backend Service (3 min)

#### 3a. Set Root Directory:
1. After project creation, click on the service created
2. Go to **Settings** tab
3. Scroll to **"Root Directory"**
4. Enter: **`backend`**
5. Click outside to save

#### 3b. Set Environment Variables:
1. Click **"Variables"** tab
2. Click **"+ New Variable"** and add each:

```bash
APP_NAME=ReSellX API
APP_ENV=production
DEBUG=false
API_PREFIX=/api
JWT_SECRET_KEY=hackathon2026-resellx-secure-jwt-secret-key-change-in-prod
JWT_ALGORITHM=HS256
JWT_ACCESS_TOKEN_EXPIRE_MINUTES=1440
CORS_ORIGINS=*
UPLOAD_DIR=uploads
MAX_UPLOAD_SIZE_MB=5
SEED_ADMIN_EMAIL=admin@resellx.in
SEED_ADMIN_PASSWORD=Admin@ReSellX2026
SEED_ADMIN_NAME=Ranchi Marketplace Admin
PASSWORD_RESET_MODE=development
```

**Note**: We're using `CORS_ORIGINS=*` for hackathon demo. For production, replace with your actual Vercel URL.

#### 3c. Add PostgreSQL Database:
1. In your Railway project dashboard, click **"+ New"**
2. Select **"Database"**
3. Choose **"Add PostgreSQL"**
4. Railway automatically creates database and sets `DATABASE_URL`

### Step 4: Generate Public URL (1 min)

1. Click on your backend service
2. Go to **Settings** tab
3. Scroll to **"Networking"** section
4. Click **"Generate Domain"**
5. **COPY THE URL** (e.g., `resellx-production-abc123.up.railway.app`)
6. **SAVE THIS URL** - You'll need it for Vercel!

### Step 5: Deploy & Seed Database (2 min)

Railway will automatically deploy when you save settings.

#### Wait for Deployment:
- Check **"Deployments"** tab
- Wait for green checkmark (usually 2-3 minutes)

#### Seed the Database:
After deployment succeeds:

**Option A - Using Railway Shell:**
1. Click on your service
2. Go to **"Shell"** tab (if available)
3. Run:
```bash
python -m alembic upgrade head
python seed.py
```

**Option B - Install Railway CLI (if Option A not available):**
```bash
# Install
npm install -g @railway/cli

# Login
railway login

# Link to project
railway link

# Run migrations
railway run python -m alembic upgrade head

# Seed data
railway run python seed.py
```

### Step 6: Verify Backend (30 sec)

Visit: `https://your-railway-url.up.railway.app/docs`

You should see the FastAPI interactive documentation (Swagger UI).

✅ **Backend is LIVE!**

---

## 🌐 PART 2: Frontend Deployment (Vercel) - 5 Minutes

### Step 1: Create Vercel Account (30 sec)

1. Go to **https://vercel.com**
2. Click **"Sign Up"** or **"Login"**
3. Choose **"Continue with GitHub"**
4. Authorize Vercel

### Step 2: Import Project (1 min)

1. Click **"Add New..."** → **"Project"**
2. Click **"Import"** next to **`shubham-intelligence/Resellx`**
3. If not listed, click **"Import a Third-Party Git Repository"** and paste:
   ```
   https://github.com/shubham-intelligence/Resellx
   ```

### Step 3: Configure Build Settings (2 min)

Vercel will auto-detect Vite. Configure:

#### Framework Preset:
- Should auto-detect as **"Vite"**
- If not, select **"Vite"** from dropdown

#### Root Directory:
- Leave as **"./"** (project root)

#### Build Command:
- Should be: `npm run build` (auto-filled)

#### Output Directory:
- Should be: `dist` (auto-filled)

#### Install Command:
- Should be: `npm install` (auto-filled)

### Step 4: Add Environment Variable (1 min)

**CRITICAL STEP:**

1. Click **"Environment Variables"** section
2. Add variable:
   - **Name**: `VITE_API_BASE_URL`
   - **Value**: `https://your-railway-url.up.railway.app/api`
   - **IMPORTANT**: Replace with YOUR Railway URL + `/api` at the end!
3. Select all environments (Production, Preview, Development)

### Step 5: Deploy (30 sec)

1. Click **"Deploy"**
2. Wait 2-3 minutes for build to complete
3. Vercel will show your live URL

✅ **Frontend is LIVE!**

---

## 🔗 PART 3: Connect Everything (2 Minutes)

### Update CORS in Railway:

1. Go back to Railway
2. Click your backend service
3. Go to **Variables** tab
4. Find `CORS_ORIGINS`
5. Update value to: `https://your-vercel-app.vercel.app`
6. Railway will auto-redeploy

### Wait for Redeploy:
- Check Deployments tab
- Wait for green checkmark

---

## 🎉 PART 4: Test Your Deployment!

### Your URLs:

📱 **Frontend (Main App)**: `https://your-app.vercel.app`
🔧 **Backend API**: `https://your-railway-url.up.railway.app`
📚 **API Docs**: `https://your-railway-url.up.railway.app/docs`

### Demo Credentials:

**Buyer Account:**
- Email: `buyer.demo@resellx.in`
- Mobile: `9835100001`
- Password: `Buyer@ReSellX2026`

**Seller Account:**
- Email: `kanke.mandi@resellx.in`
- Mobile: `9431124501`
- Password: `Seller@ReSellX2026`

**Admin Account:**
- Email: `admin@resellx.in`
- Password: `Admin@ReSellX2026`

### Test Checklist:

- [ ] Visit your Vercel URL
- [ ] Click "Login"
- [ ] Try logging in with buyer credentials
- [ ] Browse products
- [ ] Add item to cart
- [ ] Place an order
- [ ] Logout and login as seller
- [ ] View seller dashboard
- [ ] Try admin login
- [ ] View admin dashboard

---

## 📊 Hackathon Presentation URLs

Add these to your submission:

| Resource | URL | Description |
|----------|-----|-------------|
| **Live Demo** | `https://your-app.vercel.app` | Main application |
| **API Documentation** | `https://your-railway-url.up.railway.app/docs` | Interactive API docs |
| **GitHub Repository** | `https://github.com/shubham-intelligence/Resellx` | Source code |
| **Backend Health** | `https://your-railway-url.up.railway.app/api/health` | Health check |

---

## 🐛 Troubleshooting

### Issue 1: "Request failed (404)" on login

**Cause**: Environment variable not set correctly

**Fix**:
1. Check Vercel → Settings → Environment Variables
2. Verify `VITE_API_BASE_URL` exists
3. Verify it ends with `/api`
4. Redeploy: Deployments → "..." → Redeploy

### Issue 2: CORS Error

**Cause**: Backend doesn't allow your frontend domain

**Fix**:
1. Railway → Variables → Update `CORS_ORIGINS`
2. Add your Vercel URL: `https://your-app.vercel.app`
3. Wait for auto-redeploy

### Issue 3: "Can't login with demo credentials"

**Cause**: Database not seeded

**Fix**:
```bash
railway run python seed.py
```

### Issue 4: Backend shows "Application error"

**Cause**: Environment variables missing or database not connected

**Fix**:
1. Check Railway logs (Deployments → Click deployment → Logs)
2. Verify `DATABASE_URL` is set (should be automatic)
3. Check all environment variables are set

### Issue 5: Build fails on Vercel

**Cause**: Dependencies or environment variable issue

**Fix**:
1. Check build logs in Vercel
2. Verify `VITE_API_BASE_URL` is set BEFORE building
3. Try redeploying

---

## 💡 Hackathon Tips

### For Presentation:

1. **Have Both URLs Ready**:
   - Frontend for demo
   - API docs to show technical depth

2. **Demo Flow**:
   - Start as buyer → browse → add to cart
   - Switch to seller → show dashboard
   - Switch to admin → show analytics

3. **Highlight Features**:
   - Real-time inventory
   - AI pricing engine
   - Multi-role authentication
   - Bilingual support (EN/HI)
   - Dark mode & themes
   - Mobile responsive

4. **Technical Points**:
   - Full-stack TypeScript + Python
   - RESTful API
   - JWT authentication
   - PostgreSQL database
   - Responsive design
   - Production deployed

### For Judges:

**GitHub**: Complete source code with documentation
**Live Demo**: Fully functional deployment
**API Docs**: Interactive Swagger documentation
**Tech Stack**: Modern, production-grade technologies

---

## ⏱️ Deployment Timeline

| Task | Time | Status |
|------|------|--------|
| Railway Setup | 3 min | ⏳ |
| Database Config | 2 min | ⏳ |
| Backend Deploy | 3 min | ⏳ |
| Vercel Setup | 2 min | ⏳ |
| Frontend Deploy | 3 min | ⏳ |
| Testing | 2 min | ⏳ |
| **Total** | **15 min** | ⏳ |

---

## 🎯 Success Criteria

✅ Backend deployed and accessible
✅ Frontend deployed and accessible  
✅ Database seeded with demo data
✅ Login/register works
✅ All features functional
✅ No CORS errors
✅ Demo credentials work
✅ Ready for presentation

---

## 📞 Quick Reference

**Railway**: https://railway.app
**Vercel**: https://vercel.com  
**GitHub**: https://github.com/shubham-intelligence/Resellx
**Docs**: Check QUICK_START.md, RAILWAY_DEPLOY.md

---

## 🏆 You're Ready!

After completing these steps:
- ✅ Full-stack app deployed
- ✅ Database configured
- ✅ Demo data loaded
- ✅ All features working
- ✅ Ready for judges
- ✅ Ready for presentation

**Good luck with your hackathon!** 🚀🎉

---

**Need help?** Check the logs:
- Railway: Click service → Deployments → Logs
- Vercel: Click deployment → "..." → View Function Logs
