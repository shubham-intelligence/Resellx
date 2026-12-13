# 🔗 Connect Vercel Frontend to Railway Backend

Your Railway backend is **DEPLOYED** ✅ (I can see your database tables are created!)

But your Vercel frontend shows **"Request failed (404)"** because it doesn't know where your backend is.

---

## 🎯 Follow These 3 Simple Steps:

### STEP 1: Get Your Railway Backend URL (2 minutes)

1. Open **https://railway.app** in your browser
2. Click on **"daring-creativity"** project
3. Click on the **"Resellx"** service (NOT the Postgres database)
4. Go to the **"Settings"** tab
5. Scroll to **"Networking"** or **"Domains"** section
6. You should see a URL like: `resellx-production-xxxx.up.railway.app`
7. **COPY this URL** (without `https://`)

---

### STEP 2: Add Environment Variable to Vercel (3 minutes)

1. Open **https://vercel.com** in your browser
2. Click on your **"resellx-mainn"** project
3. Click **"Settings"** (top navigation menu)
4. Click **"Environment Variables"** (left sidebar)
5. Click **"Add New"** button
6. Fill in:
   ```
   Name:  VITE_API_BASE_URL
   Value: https://YOUR-RAILWAY-URL.up.railway.app/api
   ```
   **⚠️ CRITICAL: Add `/api` at the end of the URL!**

7. Check **ALL THREE** checkboxes:
   - ✅ Production
   - ✅ Preview  
   - ✅ Development
8. Click **"Save"**

**Example:**
```
If your Railway URL is: resellx-production-abc123.up.railway.app

Then set VITE_API_BASE_URL to: https://resellx-production-abc123.up.railway.app/api
                                                                                 ^^^^
                                                                              DON'T FORGET!
```

---

### STEP 3: Redeploy Vercel Frontend (2 minutes)

1. Still in Vercel, go to **"Deployments"** tab
2. Find the latest deployment at the top
3. Click the **"..."** (three dots) menu button
4. Click **"Redeploy"**
5. Wait for the build to complete (green checkmark, ~1-2 minutes)

---

## ✅ VERIFY IT WORKS:

After Vercel finishes redeploying:

1. Visit: **https://resellx-mainn.vercel.app**
2. Click **"Login"**
3. Try logging in with:
   - **Email**: `buyer.demo@resellx.in`
   - **Password**: `Buyer@ReSellX2026`

If you still see "Request failed (404)", it means:
- ❌ The environment variable wasn't saved correctly
- ❌ You forgot the `/api` at the end
- ❌ Vercel didn't redeploy yet

---

## 🌱 BONUS: Seed Your Database (Optional - 2 minutes)

If you want demo products and data:

1. Open a **NEW terminal** window
2. Run:
   ```powershell
   railway link
   ```
3. When prompted, select:
   - Workspace: **Shubham Kumar's Projects**
   - Project: **daring-creativity**
   - Environment: **production**
   - Service: **Resellx**

4. Then run:
   ```powershell
   railway run python seed.py
   ```

This adds demo products, buyers, and sellers to your database!

---

## 📊 Your URLs After Setup:

| Service | URL | Description |
|---------|-----|-------------|
| **Frontend** | https://resellx-mainn.vercel.app | Your main app |
| **Backend API** | https://YOUR-URL.up.railway.app/api | API endpoint |
| **API Docs** | https://YOUR-URL.up.railway.app/docs | Interactive docs |
| **Health Check** | https://YOUR-URL.up.railway.app/api/health | Server status |

---

## 🎉 That's It!

**Total Time:** ~7 minutes

After these steps:
- ✅ Vercel frontend talks to Railway backend
- ✅ Login works
- ✅ All features functional
- ✅ Ready for hackathon demo!

---

## 🆘 Need Help?

If you're stuck, share your Railway backend URL with me and I'll verify it's correct!
