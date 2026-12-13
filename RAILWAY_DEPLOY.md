# 🚂 Railway Deployment Guide - 5 Simple Steps

## ✅ Prerequisites
- GitHub account with your code pushed
- 5 minutes of your time

---

## 🚀 Step-by-Step Deployment

### Step 1: Create Railway Account (1 minute)

1. Go to **https://railway.app**
2. Click **"Login with GitHub"**
3. Authorize Railway to access your repositories

---

### Step 2: Create New Project (2 minutes)

1. Click **"New Project"**
2. Select **"Deploy from GitHub repo"**
3. Choose repository: **`shubham-intelligence/Resellx`**
4. Railway will start analyzing your project

---

### Step 3: Configure Backend Service (2 minutes)

1. Railway will detect your project
2. Click **"Add variables"** or go to **Variables** tab
3. Add these environment variables:

```
JWT_SECRET_KEY=resellx-production-secret-key-change-this-to-something-secure-32-chars
CORS_ORIGINS=https://your-vercel-app.vercel.app,https://resellx.vercel.app
APP_ENV=production
DEBUG=false
```

4. Click **Settings** → **Root Directory** → Set to: **`backend`**
5. Railway will automatically detect Python and start building

---

### Step 4: Add PostgreSQL Database (30 seconds)

1. In your Railway project, click **"+ New"**
2. Select **"Database"** → **"PostgreSQL"**
3. Railway will automatically:
   - Create the database
   - Set the `DATABASE_URL` environment variable
   - Connect it to your backend service

---

### Step 5: Get Your Backend URL & Connect to Vercel (2 minutes)

1. **Get Railway Backend URL:**
   - In Railway, click your backend service
   - Go to **Settings** → **Networking**
   - Click **"Generate Domain"**
   - Copy the URL (e.g., `https://resellx-backend-production.up.railway.app`)

2. **Configure Vercel:**
   - Go to **https://vercel.com/dashboard**
   - Click your ReSellX project
   - Go to **Settings** → **Environment Variables**
   - Click **"Add New"**
   - Name: `VITE_API_BASE_URL`
   - Value: `https://your-railway-url.up.railway.app/api` (add `/api` at the end!)
   - Environment: Check all (Production, Preview, Development)
   - Click **Save**

3. **Redeploy Frontend:**
   - Go to **Deployments** tab
   - Click the **"..."** menu on latest deployment
   - Click **"Redeploy"**
   - Wait 1-2 minutes

---

## 🎉 You're Done!

### Test Your Deployment:

1. **Check Backend:**
   - Visit: `https://your-railway-url.up.railway.app/docs`
   - You should see the API documentation (Swagger UI)

2. **Check Frontend:**
   - Visit your Vercel URL
   - Try logging in with demo credentials:
     - **Email**: `buyer.demo@resellx.in`
     - **Mobile**: `9835100001`
     - **Password**: `Buyer@ReSellX2026`

---

## 🔧 Seed Demo Data (Optional but Recommended)

To add demo products and users:

1. In Railway, click your backend service
2. Go to **Settings** → Click **"Deploy"**
3. Wait for deployment to complete
4. Railway will run migrations automatically

For manual seeding:
1. Install Railway CLI: `npm install -g @railway/cli`
2. Login: `railway login`
3. Link project: `railway link`
4. Run: `railway run python seed.py`

---

## 📊 Monitor Your App

**Railway Dashboard:**
- **Metrics**: CPU, Memory, Network usage
- **Logs**: Real-time application logs
- **Deployments**: History of all deployments

**Check Logs:**
1. Click your backend service
2. Go to **"Logs"** tab
3. Watch for errors or issues

---

## 🐛 Troubleshooting

### Backend shows "Application failed to respond"
- Check **Logs** tab in Railway
- Verify `DATABASE_URL` is set
- Ensure `PORT` environment variable is used

### Frontend still shows 404 errors
- Verify `VITE_API_BASE_URL` is set correctly in Vercel
- Make sure you added `/api` at the end
- Redeploy the frontend after adding the variable

### CORS errors
- Add your Vercel URL to `CORS_ORIGINS` in Railway
- Format: `https://your-app.vercel.app` (no trailing slash)
- Redeploy backend after changing

### Database connection failed
- Railway auto-sets `DATABASE_URL`
- Check **Variables** tab to confirm it exists
- Restart the service if needed

---

## 💰 Pricing

**Railway:**
- **Free tier**: $5 credit/month (enough for small projects)
- **Pro**: $20/month for more resources
- **Database**: Included in free tier

**Vercel:**
- **Free tier**: Perfect for personal projects
- Unlimited bandwidth and deployments

---

## 🔄 Future Deployments

After initial setup, deploying updates is **automatic**:

1. Push code to GitHub: `git push origin main`
2. Railway automatically detects and deploys backend
3. Vercel automatically deploys frontend
4. **Done!** No manual steps needed

---

## 📱 What You Get

- ✅ Fully working frontend on Vercel
- ✅ Fully working backend on Railway  
- ✅ PostgreSQL database
- ✅ Automatic deployments on git push
- ✅ HTTPS/SSL certificates (automatic)
- ✅ Monitoring and logs
- ✅ Professional, scalable infrastructure

---

## 🆘 Need Help?

- Railway Docs: https://docs.railway.app
- Railway Discord: https://discord.gg/railway
- Vercel Docs: https://vercel.com/docs

---

**Total Time: ~10 minutes** ⏱️

**Result: 100% Working Full-Stack Application** 🎉
