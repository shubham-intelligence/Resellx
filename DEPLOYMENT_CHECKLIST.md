# ✅ Deployment Checklist - ReSellX Hackathon

Print this or keep it open while deploying!

---

## 🚂 RAILWAY BACKEND DEPLOYMENT

### Account & Project Setup
- [ ] Go to https://railway.app
- [ ] Login with GitHub
- [ ] Create "New Project"
- [ ] Deploy from GitHub repo: `shubham-intelligence/Resellx`

### Configuration
- [ ] Set Root Directory to: `backend`
- [ ] Add PostgreSQL database (+ New → Database → PostgreSQL)
- [ ] Generate Domain (Settings → Networking → Generate Domain)
- [ ] **Copy Railway URL**: `____________________________________`

### Environment Variables (Variables Tab)
- [ ] `APP_NAME` = `ReSellX API`
- [ ] `APP_ENV` = `production`
- [ ] `DEBUG` = `false`
- [ ] `API_PREFIX` = `/api`
- [ ] `JWT_SECRET_KEY` = `hackathon2026-resellx-secure-jwt-secret-key`
- [ ] `JWT_ALGORITHM` = `HS256`
- [ ] `JWT_ACCESS_TOKEN_EXPIRE_MINUTES` = `1440`
- [ ] `CORS_ORIGINS` = `*` (temporarily for hackathon)
- [ ] `UPLOAD_DIR` = `uploads`
- [ ] `MAX_UPLOAD_SIZE_MB` = `5`
- [ ] `SEED_ADMIN_EMAIL` = `admin@resellx.in`
- [ ] `SEED_ADMIN_PASSWORD` = `Admin@ReSellX2026`
- [ ] `SEED_ADMIN_NAME` = `Ranchi Marketplace Admin`
- [ ] `PASSWORD_RESET_MODE` = `development`

### Deployment
- [ ] Wait for deployment to finish (green checkmark)
- [ ] Check logs for errors (Deployments → Click deployment → Logs)

### Database Setup
- [ ] Run migrations: `railway run python -m alembic upgrade head`
- [ ] Seed data: `railway run python seed.py`
- [ ] Verify at: `https://your-railway-url.up.railway.app/docs`

---

## ☁️ VERCEL FRONTEND DEPLOYMENT

### Account & Project Setup
- [ ] Go to https://vercel.com
- [ ] Login with GitHub
- [ ] Add New → Project
- [ ] Import: `shubham-intelligence/Resellx`

### Configuration
- [ ] Framework: Vite (auto-detected)
- [ ] Root Directory: `./` (default)
- [ ] Build Command: `npm run build` (default)
- [ ] Output Directory: `dist` (default)

### Environment Variable (CRITICAL!)
- [ ] Name: `VITE_API_BASE_URL`
- [ ] Value: `https://______________________.up.railway.app/api`
      *(Your Railway URL + /api)*
- [ ] Check all: Production, Preview, Development

### Deployment
- [ ] Click "Deploy"
- [ ] Wait for build (2-3 minutes)
- [ ] **Copy Vercel URL**: `____________________________________`

---

## 🔗 CONNECT FRONTEND TO BACKEND

### Update CORS in Railway
- [ ] Go to Railway → Your Service → Variables
- [ ] Update `CORS_ORIGINS` to your Vercel URL
- [ ] Value: `https://______________________.vercel.app`
- [ ] Wait for auto-redeploy

---

## 🧪 TESTING

### URLs to Test
- [ ] Frontend: `https://______________________.vercel.app`
- [ ] Backend API Docs: `https://______________________.up.railway.app/docs`
- [ ] Health Check: `https://______________________.up.railway.app/api/health`

### Login Tests
- [ ] Buyer login: `buyer.demo@resellx.in` / `Buyer@ReSellX2026`
- [ ] Seller login: `kanke.mandi@resellx.in` / `Seller@ReSellX2026`
- [ ] Admin login: `admin@resellx.in` / `Admin@ReSellX2026`

### Feature Tests
- [ ] Browse products
- [ ] Add to cart
- [ ] Place order
- [ ] View seller dashboard
- [ ] View admin dashboard
- [ ] Dark mode toggle
- [ ] Language toggle (EN/HI)

---

## 📋 HACKATHON SUBMISSION

### URLs to Submit
- [ ] **Live Demo**: `https://______________________.vercel.app`
- [ ] **GitHub**: `https://github.com/shubham-intelligence/Resellx`
- [ ] **API Docs**: `https://______________________.up.railway.app/docs`

### Credentials to Share
```
Buyer:  buyer.demo@resellx.in  / Buyer@ReSellX2026
Seller: kanke.mandi@resellx.in / Seller@ReSellX2026
Admin:  admin@resellx.in       / Admin@ReSellX2026
```

---

## 🐛 TROUBLESHOOTING

### If Login Shows "Request failed (404)":
- [ ] Check VITE_API_BASE_URL in Vercel
- [ ] Must end with `/api`
- [ ] Redeploy frontend after fixing

### If CORS Error:
- [ ] Update CORS_ORIGINS in Railway with Vercel URL
- [ ] Wait for Railway to redeploy

### If Demo Credentials Don't Work:
- [ ] Run: `railway run python seed.py`

### If Build Fails:
- [ ] Check build logs in Vercel/Railway
- [ ] Verify all environment variables are set

---

## ⏱️ ESTIMATED TIME: 15 MINUTES

✅ **DEPLOYMENT COMPLETE!**

**Good luck with your hackathon!** 🏆🚀
