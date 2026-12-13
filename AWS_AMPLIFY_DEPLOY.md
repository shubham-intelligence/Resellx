# AWS Amplify Deployment Guide - ReSellX

## Quick Start - Deploy in 15 Minutes

### Part 1: Deploy Frontend to AWS Amplify

1. Go to AWS Amplify Console: https://console.aws.amazon.com/amplify/
2. Click "New app" → "Host web app"
3. Connect GitHub → Select repository: shubham-intelligence/Resellx → Branch: main
4. Build settings (auto-detected):
   - Build command: npm run build
   - Output directory: dist
5. Add environment variable (leave empty for now):
   - Key: VITE_API_BASE_URL
   - Value: (add after backend deployment)
6. Click "Save and deploy" (takes 3-5 minutes)
7. You'll get URL: https://main.xxxxx.amplifyapp.com

### Part 2: Deploy Backend to Railway (Recommended)

1. Sign up: https://railway.app (use GitHub login)
2. Click "New Project" → "Deploy from GitHub repo"
3. Choose: shubham-intelligence/Resellx
4. Set root directory: /backend
5. Add PostgreSQL database: Click "New" → "Database" → "PostgreSQL"
6. Add environment variables:
   - JWT_SECRET_KEY=your-secure-random-string-here
   - ENVIRONMENT=production
7. Generate domain: Settings → Networking → Generate Domain
8. You'll get: https://your-app.up.railway.app
9. Seed database: railway run python seed.py

### Part 3: Connect Frontend to Backend

1. Go back to AWS Amplify Console
2. Environment variables → Edit VITE_API_BASE_URL
3. Set value: https://your-app.up.railway.app/api
4. Click "Redeploy this version"
5. Wait 2-3 minutes for rebuild

### Part 4: Test Your Deployment

1. Open: https://main.xxxxx.amplifyapp.com
2. Click any Quick Demo Login button
3. Verify marketplace loads with products

## Done! Your ReSellX is live 🚀

---

## Alternative: AWS Elastic Beanstalk Backend

### Prerequisites
- Install EB CLI: pip install awsebcli
- AWS Account with free tier

### Deploy Steps

1. Navigate to backend:
   cd backend

2. Initialize EB:
   eb init -p python-3.11 resellx-backend --region us-east-1

3. Create environment with database:
   eb create resellx-prod --database.engine postgres --database.username resellx_admin

4. Set environment variables:
   eb setenv JWT_SECRET_KEY=your-secure-random-string ENVIRONMENT=production

5. Deploy:
   eb deploy

6. Get URL:
   eb status

7. Seed database:
   eb ssh
   python seed.py
   exit

8. Update Amplify:
   Set VITE_API_BASE_URL=https://resellx-prod.elasticbeanstalk.com/api

---

## Troubleshooting

### 404 Errors on Login
- Check VITE_API_BASE_URL in Amplify environment variables
- Must end with /api
- Redeploy frontend after changing

### CORS Errors
- Backend CORS is configured for *.amplifyapp.com
- If using custom domain, update backend/app/main.py

### No Products Showing
- Run seed.py on deployed backend
- Check backend logs for database connection errors

---

## Cost Estimates

Railway: 5 USD/month credit (free tier)
AWS Amplify: 1000 build minutes/month (free tier)
AWS Elastic Beanstalk: 750 hours/month for 12 months (free tier)

**Recommended**: Railway for hackathon (simplest setup)

---

## Files Created for Deployment

- amplify.yml - AWS Amplify build configuration
- .env.example - Environment variable template
- Backend already configured with Procfile and railway.json

---

## Next Steps After Deployment

1. Test all features (login, browse, create listing)
2. Add custom domain (optional)
3. Monitor usage in AWS Console
4. Scale backend if needed (Railway auto-scales)

**Your hackathon demo is ready!**
