# 🏗️ ReSellX Project Structure

## 📁 Root Directory

```
resellx/
├── 📂 backend/              # Python FastAPI Backend
├── 📂 src/                  # React Frontend Source
├── 📂 public/               # Static Assets
├── 📂 dist/                 # Production Build Output
├── 📂 docs/                 # Documentation
├── 📄 package.json          # Frontend Dependencies
├── 📄 vite.config.ts        # Vite Configuration
├── 📄 tsconfig.json         # TypeScript Configuration
└── 📄 vercel.json           # Vercel Deployment Config
```

---

## 🔧 Backend Structure

```
backend/
├── 📂 app/                     # Main Application
│   ├── 📂 api/                 # API Layer
│   │   └── 📂 routes/          # API Endpoints
│   ├── 📂 core/                # Core Config
│   │   ├── config.py           # Settings
│   │   └── security.py         # Auth & Security
│   ├── 📂 database/            # Database Layer
│   │   └── session.py          # DB Connection
│   ├── 📂 models/              # SQLAlchemy Models
│   │   └── models.py           # Data Models
│   ├── 📂 schemas/             # Pydantic Schemas
│   │   └── schemas.py          # API Schemas
│   └── 📂 services/            # Business Logic
│       ├── ai_service.py       # AI Engine Integration
│       ├── seed.py             # Database Seeding
│       └── validation.py       # Data Validation
│
├── 📂 ai_engine/               # AI Pricing & Matching
│   ├── buyer_matching.py       # Buyer-Product Matching
│   ├── smart_pricing.py        # AI Price Calculator
│   ├── sample_data.py          # Demo Data
│   └── __init__.py
│
├── 📂 alembic/                 # Database Migrations
│   ├── versions/               # Migration Scripts
│   └── env.py                  # Alembic Config
│
├── 📂 tests/                   # Backend Tests
├── 📂 uploads/                 # Product Images
├── 📄 .env                     # Environment Variables
├── 📄 requirements.txt         # Python Dependencies
├── 📄 railway.json             # Railway Deploy Config
├── 📄 seed.py                  # Database Seeder
└── 📄 resellx_dev.db           # SQLite Database (Dev)
```

---

## ⚛️ Frontend Structure

```
src/
├── 📂 components/              # React Components
│   ├── AdminOverview.tsx       # Admin Dashboard
│   ├── BuyerMarketplace.tsx    # Buyer View
│   ├── EntryAuthScreen.tsx     # Login/Signup
│   ├── ReSellXLogo.tsx         # Branding
│   └── SellerDashboard.tsx     # Seller Portal
│
├── 📂 services/                # API Services
│   └── backendApi.ts           # Backend Communication
│
├── 📂 utils/                   # Utilities
│   ├── pricingAndRules.ts      # Business Rules
│   └── ranchiData.ts           # Locality Data
│
├── 📄 App.tsx                  # Main App Component
├── 📄 index.css                # Global Styles
└── 📄 main.tsx                 # Entry Point
```

---

## 📚 Documentation Files

```
📄 README.md                        # Project Overview
📄 QUICK_START.md                   # Getting Started Guide
📄 HACKATHON_DEPLOY.md              # Complete Deployment Guide
📄 CONNECT_VERCEL_TO_RAILWAY.md     # Backend Connection
📄 DEPLOYMENT_CHECKLIST.md          # Pre-launch Checklist
📄 QUICK_DEMO_LOGIN.md              # Demo Login Feature
📄 ARCHITECTURE.md                  # System Architecture
📄 PROJECT_STRUCTURE.md             # This File
```

---

## 🚀 Deployment Scripts

```
📄 get-railway-url.ps1              # Railway URL Helper
📄 seed-railway.ps1                 # Database Seeding Script
```

---

## 🔑 Key Files Explained

### Frontend
- **`vite.config.ts`** - Vite build configuration
- **`vercel.json`** - Vercel deployment settings
- **`package.json`** - npm dependencies and scripts
- **`.npmrc`** - npm registry configuration

### Backend
- **`requirements.txt`** - Python dependencies
- **`railway.json`** - Railway deployment config
- **`alembic.ini`** - Database migration config
- **`.env`** - Environment variables (local)
- **`seed.py`** - Database seeding script

---

## 🗑️ Cleaned Up (Removed)

The following unnecessary files have been removed:

- ❌ `.aistudio/` - AI Studio artifacts
- ❌ `.pytest_cache/` - Test cache
- ❌ `ai_engine/` (root) - Moved to backend
- ❌ `.env.example` files - Redundant
- ❌ `RAILWAY_DEPLOY.md` - Consolidated
- ❌ `DEPLOYMENT.md` - Consolidated
- ❌ `test_resellx.db` - Test database

---

## 📦 Build Outputs

### Frontend Build
```
dist/
├── index.html              # Entry HTML
├── assets/
│   ├── index-*.css         # Bundled CSS (~66KB)
│   └── index-*.js          # Bundled JS (~438KB)
```

### Database
```
backend/resellx_dev.db      # SQLite Database (Development)
```

---

## 🌐 URLs & Endpoints

### Local Development
- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:8000
- **API Docs**: http://localhost:8000/docs
- **Health Check**: http://localhost:8000/api/health

### Production
- **Frontend**: https://resellx-mainn.vercel.app
- **Backend**: https://your-railway-url.up.railway.app
- **API**: https://your-railway-url.up.railway.app/api
- **API Docs**: https://your-railway-url.up.railway.app/docs

---

## 🔄 Workflow

### Development Flow
1. Frontend: `npm run dev` → Port 3000
2. Backend: `cd backend && python -m uvicorn app.main:app --reload` → Port 8000
3. Database: SQLite (`resellx_dev.db`)

### Production Flow
1. Frontend: Vercel (auto-deploy from GitHub)
2. Backend: Railway (auto-deploy from GitHub)
3. Database: PostgreSQL (Railway managed)

---

## 📊 File Count Summary

- **Frontend Files**: ~40 files
- **Backend Files**: ~50 files
- **Documentation**: 8 files
- **Configuration**: 10 files
- **Total**: ~108 files (excluding node_modules, .venv, .git)

---

## ✅ All Systems Organized!

This structure is clean, well-organized, and production-ready! 🚀
