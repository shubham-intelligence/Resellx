# ✅ Deployment Checklist

Use this checklist to ensure successful deployment.

## 🎯 Pre-Deployment

- [ ] Code is pushed to GitHub
- [ ] Railway account created
- [ ] Vercel account created
- [ ] Read QUICK_START.md or RAILWAY_DEPLOY.md

## 🚂 Railway Backend Deployment

- [ ] Created new Railway project
- [ ] Connected GitHub repository
- [ ] Set root directory to `backend`
- [ ] Added PostgreSQL database
- [ ] Added environment variables:
  - [ ] `JWT_SECRET_KEY`
  - [ ] `CORS_ORIGINS`
  - [ ] `DATABASE_URL` (auto-added by Railway)
- [ ] Generated domain/URL
- [ ] Backend is building (check deployment logs)
- [ ] Copied backend URL

## 🌐 Vercel Frontend Deployment

- [ ] Created new Vercel project
- [ ] Imported GitHub repository
- [ ] Added environment variable:
  - [ ] `VITE_API_BASE_URL` = `https://your-railway-url.up.railway.app/api`
- [ ] Deployed successfully
- [ ] Copied frontend URL

## 🔗 Connection & Configuration

- [ ] Updated Railway `CORS_ORIGINS` with Vercel URL
- [ ] Redeployed Railway backend (if needed)
- [ ] Redeployed Vercel frontend (if needed)

## ✨ Testing

- [ ] Visited `https://your-railway-url.up.railway.app/docs` - Shows API docs
- [ ] Visited `https://your-railway-url.up.railway.app/api/health` - Shows `{"status": "healthy"}`
- [ ] Visited Vercel frontend URL - Loads without errors
- [ ] Can access login page
- [ ] Login works with demo credentials:
  - Email: `buyer.demo@resellx.in`
  - Password: `Buyer@ReSellX2026`
- [ ] Products load on storefront
- [ ] Can add items to cart
- [ ] Can view order history

## 🎊 Post-Deployment

- [ ] Bookmarked Vercel dashboard
- [ ] Bookmarked Railway dashboard
- [ ] Noted backend URL for future reference
- [ ] Noted frontend URL to share
- [ ] (Optional) Set up custom domain

## 🐛 Troubleshooting Reference

If something doesn't work, check:

1. **Railway Logs**: Railway Dashboard → Your Service → Logs
2. **Vercel Logs**: Vercel Dashboard → Your Project → Deployments → Click deployment → Logs
3. **Browser Console**: Press F12 → Console tab (check for errors)
4. **Network Tab**: F12 → Network tab (check API calls)

Common issues:
- 404 errors → Check `VITE_API_BASE_URL` has `/api` at end
- CORS errors → Update `CORS_ORIGINS` in Railway
- Database errors → Verify PostgreSQL is added in Railway
- Build errors → Check logs for missing dependencies

## 📞 Getting Help

- Review: QUICK_START.md
- Review: RAILWAY_DEPLOY.md
- Review: DEPLOYMENT.md
- Railway Docs: https://docs.railway.app
- Vercel Docs: https://vercel.com/docs

---

**Once all items are checked, your deployment is complete! 🎉**
