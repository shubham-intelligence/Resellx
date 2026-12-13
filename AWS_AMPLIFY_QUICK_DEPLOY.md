# 🚀 AWS AMPLIFY QUICK DEPLOY

## Step 1: Push Code to GitHub ✅
Your code is already on GitHub: https://github.com/shubham-intelligence/Resellx

## Step 2: Deploy Frontend (5 minutes)

1. **Go to AWS Amplify**: https://console.aws.amazon.com/amplify/
2. **Click** "New app" → "Host web app"
3. **Select** GitHub → Authorize → Choose "shubham-intelligence/Resellx" → Branch: main
4. **Build Settings** (auto-detected):
   - App name: resellx
   - Build command: npm run build
   - Output directory: dist
5. **Environment variable**:
   - Key: VITE_API_BASE_URL
   - Value: (leave empty, add after backend)
6. **Click** "Save and deploy"
7. **Wait** 3-5 minutes
8. **Copy your URL**: https://main.xxxxxx.amplifyapp.com

## Step 3: Deploy Backend (10 minutes)

### Option A: Railway (Easiest)

1. **Sign up**: https://railway.app (use GitHub)
2. **New Project** → "Deploy from GitHub repo" → Choose: shubham-intelligence/Resellx
3. **Configure**:
   - Root directory: /backend
4. **Add Database**: New → Database → PostgreSQL
5. **Environment Variables**:
   `
   JWT_SECRET_KEY=change-this-to-secure-random-string-32-chars-min
   ENVIRONMENT=production
   CORS_ORIGINS=http://localhost:3000,https://main.xxxxxx.amplifyapp.com
   `
   (Replace xxxxxx with your Amplify URL)
6. **Generate Domain**: Settings → Networking → Generate Domain
7. **Copy URL**: https://your-app.up.railway.app
8. **Seed Database**:
   - Install Railway CLI: npm i -g @railway/cli
   - Run: railway login
   - Run: railway run python seed.py

### Option B: AWS Elastic Beanstalk

1. **Install EB CLI**: pip install awsebcli
2. **Navigate**: cd backend
3. **Init**: eb init -p python-3.11 resellx-backend --region us-east-1
4. **Create**: eb create resellx-prod --database.engine postgres
5. **Set Vars**: eb setenv JWT_SECRET_KEY=your-secret ENVIRONMENT=production CORS_ORIGINS=https://main.xxxxxx.amplifyapp.com
6. **Deploy**: eb deploy
7. **Get URL**: eb status
8. **Seed**: eb ssh → python seed.py → exit

## Step 4: Connect Frontend to Backend (2 minutes)

1. **Go to AWS Amplify Console** → Your App
2. **Environment variables** → Edit VITE_API_BASE_URL
3. **Set value**:
   - Railway: https://your-app.up.railway.app/api
   - Elastic Beanstalk: https://resellx-prod.elasticbeanstalk.com/api
4. **Redeploy**: Click "Redeploy this version"
5. **Wait** 2-3 minutes

## Step 5: Test 🎉

1. **Open**: https://main.xxxxxx.amplifyapp.com
2. **Click**: Quick Demo Login (any button)
3. **Verify**:
   - ✅ Login works
   - ✅ Products show
   - ✅ Can create listing
   - ✅ Marketplace loads

## 🎊 YOU'RE LIVE!

Your ReSellX hackathon demo is ready to present!

---

## Troubleshooting

**404 Error on Login:**
- Check VITE_API_BASE_URL ends with /api
- Redeploy frontend after changing env var

**No Products:**
- Run seed.py on backend

**CORS Error:**
- Add your Amplify URL to CORS_ORIGINS in backend env vars
- Redeploy backend

---

## Demo Credentials

- **Buyer**: buyer.demo@resellx.in / Buyer@ReSellX2026
- **Seller**: kanke.mandi@resellx.in / Seller@ReSellX2026
- **Admin**: admin@resellx.in / Admin@ReSellX2026

---

## Files Created

✅ amplify.yml - Build configuration
✅ .env.example - Environment template (frontend)
✅ backend/.env.example - Environment template (backend)
✅ AWS_AMPLIFY_DEPLOY.md - Detailed guide
✅ AWS_AMPLIFY_QUICK_DEPLOY.md - This file

---

## Cost

- **Railway**: FREE (5 USD/month credit)
- **AWS Amplify**: FREE (1000 build minutes/month)
- **AWS Elastic Beanstalk**: FREE for 12 months

**Total Monthly Cost**: 0 USD for hackathon! 🎉
