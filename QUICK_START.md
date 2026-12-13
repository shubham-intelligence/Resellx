# ⚡ Quick Start - Get ReSellX Running in 10 Minutes

## 🎯 Goal
Get your full-stack ReSellX marketplace live with working login, products, and orders.

---

## 📋 What You Need
1. GitHub account (you have this ✅)
2. Railway account (create at https://railway.app)
3. Vercel account (create at https://vercel.com)
4. 10 minutes

---

## 🚀 3-Step Deployment

### Step 1️⃣: Deploy Backend to Railway (5 min)

**Visit**: https://railway.app

1. Click **"Login with GitHub"**
2. Click **"New Project"**
3. Select **"Deploy from GitHub repo"**
4. Choose: **`shubham-intelligence/Resellx`**
5. **Important**: Set root directory to `backend`
6. Add PostgreSQL database (click "+ New" → "Database" → "PostgreSQL")
7. Add environment variables:
   ```
   JWT_SECRET_KEY=your-secure-secret-key-32-characters-long
   CORS_ORIGINS=*
   ```
8. Click **"Generate Domain"** (under Settings → Networking)
9. **Copy the URL** (e.g., `https://resellx-production.up.railway.app`)

✅ **Backend is now live!**

---

### Step 2️⃣: Deploy Frontend to Vercel (3 min)

**Visit**: https://vercel.com

1. Click **"Add New" → "Project"**
2. Import: **`shubham-intelligence/Resellx`**
3. **Before deploying**, add environment variable:
   - Name: `VITE_API_BASE_URL`
   - Value: `https://your-railway-url.up.railway.app/api` ⚠️ **ADD `/api` at the end!**
4. Click **"Deploy"**
5. Wait 2 minutes

✅ **Frontend is now live!**

---

### Step 3️⃣: Test Your App (2 min)

1. Visit your Vercel URL
2. Click **"Login"**
3. Use demo credentials:
   - **Email**: `buyer.demo@resellx.in`
   - **Password**: `Buyer@ReSellX2026`

✅ **If login works, you're done! 🎉**

---

## 🎊 What You Just Built

- ✅ Full marketplace website
- ✅ User authentication (Buyer/Seller/Admin)
- ✅ Product listings
- ✅ Shopping cart
- ✅ Order management
- ✅ AI-powered features
- ✅ Multi-language support (English/Hindi)
- ✅ Dark mode
- ✅ Mobile responsive

---

## 📱 URLs to Bookmark

| Service | URL | What It Does |
|---------|-----|--------------|
| Frontend | `your-app.vercel.app` | Your marketplace website |
| Backend API | `your-app.railway.app/api` | Backend API |
| API Docs | `your-app.railway.app/docs` | Interactive API documentation |
| Railway Dashboard | `railway.app/project/...` | Monitor backend |
| Vercel Dashboard | `vercel.com/dashboard` | Monitor frontend |

---

## 🔐 Demo Accounts

After deployment, you can log in with these accounts:

| Role | Email | Mobile | Password |
|------|-------|--------|----------|
| **Buyer** | buyer.demo@resellx.in | 9835100001 | Buyer@ReSellX2026 |
| **Seller** | kanke.mandi@resellx.in | 9431124501 | Seller@ReSellX2026 |
| **Admin** | admin@resellx.in | - | Admin@ReSellX2026 |

---

## 🐛 Something Not Working?

### "Request failed (404)" or "Network Error"
❌ **Problem**: Backend URL not set correctly
✅ **Fix**: 
1. Go to Vercel → Settings → Environment Variables
2. Check `VITE_API_BASE_URL` ends with `/api`
3. Example: `https://resellx-production.up.railway.app/api`
4. Redeploy frontend

### "CORS Error" in browser console
❌ **Problem**: Backend doesn't allow frontend domain
✅ **Fix**:
1. Go to Railway → Your service → Variables
2. Update `CORS_ORIGINS` to: `https://your-vercel-url.vercel.app`
3. Or set to `*` (allow all - for testing only)
4. Redeploy backend

### Backend shows "Application failed to respond"
❌ **Problem**: Database not connected or env vars missing
✅ **Fix**:
1. Check Railway logs (click service → "Logs" tab)
2. Verify PostgreSQL database is added
3. Check `DATABASE_URL` exists in Variables
4. Restart the service

---

## 💡 Pro Tips

1. **Logs are your friend**: Check Railway logs if backend fails
2. **Environment variables**: Double-check spelling and format
3. **Redeploy after changes**: Changes to env vars need redeploy
4. **Test backend first**: Visit `/docs` endpoint to verify backend works
5. **Use demo accounts**: Don't create new accounts until you verify login works

---

## 🔄 Updating Your App

Deployment is now **automatic**:

```bash
git add .
git commit -m "your changes"
git push origin main
```

Both Railway and Vercel will auto-deploy! 🚀

---

## 📚 More Help

- **Detailed guide**: See `RAILWAY_DEPLOY.md`
- **Full documentation**: See `DEPLOYMENT.md`
- **Railway help**: https://docs.railway.app
- **Vercel help**: https://vercel.com/docs

---

## ✨ You're All Set!

Your marketplace is now live and ready to use. Share your Vercel URL with others!

**Total time**: ~10 minutes ⏱️
**Difficulty**: Easy 🟢
**Result**: Professional full-stack app 🎉
