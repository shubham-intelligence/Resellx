# ?? Deploy ReSellX - Get Your Live URLs!

## ?? Goal
Deploy your complete ReSellX marketplace and get:
- ? **Frontend URL**: `https://resellx-mainn.vercel.app` (or custom domain)
- ? **Backend URL**: `https://your-app.up.railway.app`
- ? **Fully working demo login** on live site

---

## ?? Prerequisites (Already Done ?)
- ? GitHub repo: https://github.com/shubham-intelligence/Resellx
- ? Code is pushed and up-to-date
- ? Frontend build tested (438KB, works locally)
- ? Backend tested (localhost:8000 works)
- ? Demo login buttons added

---

## ?? DEPLOYMENT PLAN (15 Minutes Total)

### PART 1: Deploy Backend to Railway (8 minutes)
### PART 2: Deploy Frontend to Vercel (5 minutes)
### PART 3: Connect & Test (2 minutes)

---

## ?? PART 1: Deploy Backend to Railway

### Step 1.1: Create Railway Account
1. Go to: **https://railway.app**
2. Click **"Login with GitHub"**
3. Authorize Railway to access your repos

### Step 1.2: Create New Project
1. Click **"New Project"**
2. Select **"Deploy from GitHub repo"**
3. Choose: **`shubham-intelligence/Resellx`**

### Step 1.3: Configure Backend Service
After project created:

1. **Click on the service created**
2. Go to **"Settings"** tab
3. Find **"Root Directory"**
4. Set to: **`backend`** ? IMPORTANT!
5. Click outside to save

### Step 1.4: Add PostgreSQL Database
1. In project dashboard, click **"+ New"**
2. Select **"Database"**
3. Choose **"Add PostgreSQL"**
4. Railway auto-connects it (sets DATABASE_URL)

### Step 1.5: Set Environment Variables
Click **"Variables"** tab, add each:

```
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

### Step 1.6: Generate Public Domain
1. Still in service, go to **"Settings"** tab
2. Scroll to **"Networking"** section
3. Click **"Generate Domain"**
4. **COPY THE URL!** (e.g., `resellx-production-abc123.up.railway.app`)
5. **Save it somewhere** - you'll need it!

### Step 1.7: Wait for Deployment
1. Go to **"Deployments"** tab
2. Watch the build logs
3. Wait for **green checkmark** (2-3 minutes)

### Step 1.8: Seed Database
Once deployed successfully:

**Option A - Install Railway CLI:**
```powershell
npm install -g @railway/cli
railway login
railway link
# Select: Shubham Kumar's Projects ? daring-creativity ? production ? Resellx
railway run python -m alembic upgrade head
railway run python seed.py
```

**Option B - Use Railway Shell (if available):**
1. Click service ? **"Shell"** tab
2. Run: `python -m alembic upgrade head`
3. Run: `python seed.py`

### ? Step 1.9: Verify Backend Works
Visit: `https://your-railway-url.up.railway.app/docs`

You should see FastAPI Swagger documentation!

---

## ? PART 2: Deploy Frontend to Vercel

### Step 2.1: Create Vercel Account
1. Go to: **https://vercel.com**
2. Click **"Sign Up"** or **"Login"**
3. Choose **"Continue with GitHub"**
4. Authorize Vercel

### Step 2.2: Import Project
1. Click **"Add New..."** ? **"Project"**
2. Find **`shubham-intelligence/Resellx`**
3. Click **"Import"**

### Step 2.3: Configure Build Settings
Vercel should auto-detect Vite:

- **Framework Preset**: Vite (auto-detected)
- **Root Directory**: `./` (leave default)
- **Build Command**: `npm run build` (auto-filled)
- **Output Directory**: `dist` (auto-filled)
- **Install Command**: `npm install` (auto-filled)

### Step 2.4: Add Environment Variable ?? CRITICAL!
Before clicking "Deploy":

1. Expand **"Environment Variables"** section
2. Click **"Add"**
3. Enter:
   - **Name**: `VITE_API_BASE_URL`
   - **Value**: `https://YOUR-RAILWAY-URL.up.railway.app/api`
   - **IMPORTANT**: Replace `YOUR-RAILWAY-URL` with your actual Railway domain!
   - **IMPORTANT**: Add `/api` at the end!
4. Select **all 3 environments**: Production, Preview, Development

**Example:**
```
Name:  VITE_API_BASE_URL
Value: https://resellx-production-abc123.up.railway.app/api
                                                      ^^^^
                                                   DON'T FORGET!
```

### Step 2.5: Deploy!
1. Click **"Deploy"**
2. Wait 2-3 minutes for build
3. Vercel will show your live URL!

---

## ?? PART 3: Connect & Test

### Step 3.1: Update CORS in Railway
1. Go back to **Railway**
2. Click your backend service
3. Go to **"Variables"** tab
4. Find **`CORS_ORIGINS`**
5. Update value to: `https://your-vercel-app.vercel.app`
6. Railway will auto-redeploy (wait for green checkmark)

### Step 3.2: Test Your Live App! ??
1. Visit your **Vercel URL**
2. Click **"?? Quick Demo Login (Buyer)"**
3. Should login successfully!
4. Browse products, add to cart, etc.

### Step 3.3: Test All Roles
- **Buyer**: `buyer.demo@resellx.in` / `Buyer@ReSellX2026`
- **Seller**: `kanke.mandi@resellx.in` / `Seller@ReSellX2026`
- **Admin**: `admin@resellx.in` / `Admin@ReSellX2026`

---

## ?? Your Production URLs

After deployment, you'll have:

| Service | URL | Description |
|---------|-----|-------------|
| **Frontend** | `https://resellx-mainn.vercel.app` | Main app |
| **Backend API** | `https://your-railway-url.up.railway.app/api` | API endpoint |
| **API Docs** | `https://your-railway-url.up.railway.app/docs` | Swagger UI |
| **Health Check** | `https://your-railway-url.up.railway.app/api/health` | Status check |

---

## ?? Troubleshooting

### Issue: "Request failed (404)" on live site
**Solution**: 
1. Check Vercel environment variable is set correctly
2. Verify Railway backend is deployed (green checkmark)
3. Make sure `/api` is at the end of VITE_API_BASE_URL
4. Redeploy Vercel after fixing

### Issue: CORS Error
**Solution**:
1. Update `CORS_ORIGINS` in Railway to your Vercel URL
2. Wait for Railway to redeploy
3. Clear browser cache and try again

### Issue: Can't login with demo credentials
**Solution**:
1. Check Railway logs: Deployments ? Click deployment ? Logs
2. Run: `railway run python seed.py` to seed database
3. Verify database is connected (check Variables ? DATABASE_URL exists)

---

## ?? Deployment Checklist

Before deploying:
- ? Latest code pushed to GitHub
- ? Frontend builds successfully (`npm run build`)
- ? Backend works locally (localhost:8000)

Railway Backend:
- [ ] Railway account created
- [ ] Project created from GitHub
- [ ] Root directory set to `backend`
- [ ] PostgreSQL database added
- [ ] Environment variables set
- [ ] Public domain generated
- [ ] Deployment successful (green checkmark)
- [ ] Database seeded
- [ ] API docs accessible

Vercel Frontend:
- [ ] Vercel account created
- [ ] Project imported from GitHub
- [ ] `VITE_API_BASE_URL` environment variable set
- [ ] Deployment successful
- [ ] Live site accessible

Connection:
- [ ] CORS updated in Railway
- [ ] Demo login works on live site
- [ ] All features functional

---

## ?? Success!

After completing these steps, you'll have:
- ? Fully deployed full-stack application
- ? Professional production URLs
- ? Working demo login on live site
- ? Ready for hackathon presentation
- ? Shareable with judges and users

**Total Time**: ~15 minutes  
**Difficulty**: Easy (just follow the steps!)

---

## ?? Pro Tips

### For Hackathon Presentation:
- Share your Vercel URL with judges
- Demo the Quick Demo Login buttons
- Show the API documentation
- Highlight the full-stack deployment

### For Resume/Portfolio:
- Add both URLs to your resume
- Screenshot the live app
- Mention: "Full-stack deployment on Vercel + Railway"
- Include GitHub repo link

### Cost:
- **Railway**: Free tier (500 hours/month)
- **Vercel**: Free tier (unlimited hobby projects)
- **Total**: $0/month! ??

---

## ?? Ready to Deploy?

Follow the steps above in order. Take your time, and you'll have a live app in 15 minutes!

**Good luck!** ??
