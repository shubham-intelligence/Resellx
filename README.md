# ReSellX â€” AI-Powered B2B + B2C Surplus Inventory Marketplace

**Tagline:** *Give Surplus a Second Chance.*

ReSellX is a full-stack local surplus and resale marketplace tailored for **Ranchi, Jharkhand** (with full English and Hindi UI support, 5 color themes, Day/Night mode, Buyer Storefront, Seller Command Dashboard, and Admin Command Center).

---

## ðŸš€ Quick Deploy (10 Minutes)

**Want it live right now?** â†’ See **[QUICK_START.md](./QUICK_START.md)** for 3-step deployment to Railway + Vercel.

**Detailed deployment guide** â†’ See **[RAILWAY_DEPLOY.md](./RAILWAY_DEPLOY.md)** or **[DEPLOYMENT.md](./DEPLOYMENT.md)**

---

## Tech Stack

- **Frontend:** React 19, TypeScript, Vite, Tailwind CSS v4, Lucide Icons
- **Backend:** Python 3.12, FastAPI, Pydantic v2, Uvicorn
- **Database & ORM:** PostgreSQL (primary, with SQLite local development fallback), SQLAlchemy 2.0, Alembic migrations
- **Authentication & Security:** Argon2 password hashing (`argon2-cffi`), JWT access tokens (`PyJWT`), role-based access control (`buyer`, `seller`, `admin`)
- **AI Engine (`ai_engine/`):**
  - Transparent **rule-based** Smart Pricing Engine (`smart_pricing.py`)
  - Weighted Buyer Matching Engine (`buyer_matching.py`: `M = 0.40C + 0.30L + 0.20Q + 0.10P`)
- **Testing:** Pytest (`backend/tests/test_api.py`), Node test runner (`src/utils/pricingAndRules.test.ts`)

---

## Project Structure

```text
ReSellX/
â”œâ”€â”€ src/                        # Existing React + Vite frontend
â”‚   â”œâ”€â”€ components/             # UI screens, dashboards, modals, logo, doodle bg
â”‚   â”œâ”€â”€ services/
â”‚   â”‚   â”œâ”€â”€ backendApi.ts       # REST API client + JWT session management
â”‚   â”‚   â””â”€â”€ api.js              # Local unit-test contract helper
â”‚   â”œâ”€â”€ utils/                  # Ranchi data, pricing rules & unit tests
â”‚   â”œâ”€â”€ App.tsx
â”‚   â””â”€â”€ main.tsx
â”œâ”€â”€ backend/
â”‚   â”œâ”€â”€ app/
â”‚   â”‚   â”œâ”€â”€ core/               # Settings (.env) & JWT/Argon2 security
â”‚   â”‚   â”œâ”€â”€ database/           # SQLAlchemy engine & session management
â”‚   â”‚   â”œâ”€â”€ models/             # 11 core SQLAlchemy tables + wishlist & reset tokens
â”‚   â”‚   â”œâ”€â”€ routes/             # Auth, Products, Seller, Cart/Orders, AI, Admin, Reviews/Uploads
â”‚   â”‚   â”œâ”€â”€ schemas/            # Pydantic request/response contracts
â”‚   â”‚   â”œâ”€â”€ services/           # Validation, AI wrapper, serialization, seeding
â”‚   â”‚   â””â”€â”€ main.py             # FastAPI application entrypoint
â”‚   â”œâ”€â”€ alembic/                # Alembic migration scripts
â”‚   â”œâ”€â”€ tests/                  # Pytest integration suite
â”‚   â”œâ”€â”€ uploads/                # Local image upload directory
â”‚   â”œâ”€â”€ seed.py                 # Standalone DB seed CLI
â”‚   â”œâ”€â”€ requirements.txt
â”‚   â””â”€â”€ .env.example
â”œâ”€â”€ ai_engine/
â”‚   â”œâ”€â”€ smart_pricing.py        # Rule-based pricing formula & safety floor clamping
â”‚   â”œâ”€â”€ buyer_matching.py       # M = 0.40C + 0.30L + 0.20Q + 0.10P matching engine
â”‚   â””â”€â”€ sample_data.py          # Synthetic Ranchi demo sellers & buyer profiles
â”œâ”€â”€ docs/
â”‚   â”œâ”€â”€ architecture.md
â”‚   â””â”€â”€ api_documentation.md
â”œâ”€â”€ package.json
â”œâ”€â”€ vite.config.ts              # Includes /api & /uploads dev proxy to FastAPI
â””â”€â”€ README.md
```

---

## Prerequisites

- **Node.js** 18+ (tested with v24.19.0) & npm
- **Python** 3.12+
- **PostgreSQL** 15+ (recommended for production/full DB setup; a local SQLite dev fallback `resellx_dev.db` is also supported automatically if PostgreSQL is not yet installed)

---

## 1. PostgreSQL & Environment Setup

1. Create a PostgreSQL database (if using PostgreSQL):
   ```sql
   CREATE DATABASE resellx;
   ```
2. Copy `backend/.env.example` to `backend/.env` and configure your database URL & JWT secret:
   ```bash
   cp backend/.env.example backend/.env
   ```
   For PostgreSQL:
   ```env
   DATABASE_URL=postgresql+psycopg://postgres:YOUR_PASSWORD@localhost:5432/resellx
   JWT_SECRET_KEY=replace-with-a-strong-random-32-char-secret
   ```
   *(If PostgreSQL is not installed locally, you can use `DATABASE_URL=sqlite:///./resellx_dev.db` in `backend/.env` for instant local development.)*

---

## 2. Backend Installation, Migration & Seeding

```bash
cd backend
python -m venv .venv
# Windows PowerShell:
.\.venv\Scripts\Activate.ps1
# macOS/Linux:
# source .venv/bin/activate

pip install -r requirements.txt

# Run Alembic database migrations
python -m alembic upgrade head

# Seed Ranchi demo data (Admin, Demo Buyer, 8 Verified Sellers, 26 Surplus Products, Sample Orders)
python seed.py

# Start FastAPI server
python -m uvicorn app.main:app --reload --port 8000
```

- **Swagger UI API Docs:** http://localhost:8000/docs
- **Health Check:** http://localhost:8000/api/health

---

## 3. Frontend Installation & Running

In a separate terminal at the project root (`ReSellX/`):

```bash
npm install --legacy-peer-deps
npm run dev
```

- **Frontend App URL:** http://localhost:3000  
  *(Vite automatically proxies `/api/*` and `/uploads/*` requests to `http://127.0.0.1:8000`.)*

---

## ðŸš€ Deployment to Production

### Frontend (Vercel) + Backend (Railway/Render)

**See [DEPLOYMENT.md](./DEPLOYMENT.md) for detailed deployment instructions.**

**Quick Summary:**

1. **Frontend on Vercel**: 
   - Import GitHub repository
   - Set environment variable: `VITE_API_BASE_URL=https://your-backend-url.com/api`
   - Deploy

2. **Backend on Railway/Render/Fly.io**:
   - Deploy `backend/` folder
   - Add PostgreSQL database
   - Set environment variables (`DATABASE_URL`, `JWT_SECRET_KEY`, `CORS_ORIGINS`)
   - Run migrations: `alembic upgrade head`
   - Seed data: `python seed.py`

3. **Connect them**:
   - Update Vercel's `VITE_API_BASE_URL` with your backend URL
   - Redeploy frontend

**Current Deployment:**
- Frontend: https://github.com/shubham-intelligence/Resellx
- Backend: **Not yet deployed** (see DEPLOYMENT.md for options)

---

## 4. Demo Accounts (Seeded for Ranchi MVP)

| Role | Identifier (Email / Mobile) | Password | Notes |
|---|---|---|---|
| **Buyer** | `buyer.demo@resellx.in` or `9835100001` | `Buyer@ReSellX2026` | Pre-seeded Lalpur buyer |
| **Seller (Verified)** | `kanke.mandi@resellx.in` or `9431124501` | `Seller@ReSellX2026` | Kanke Kisan Mandi & Organics |
| **Seller (Verified)** | `upperbazar.textile@resellx.in` or `9934133409` | `Seller@ReSellX2026` | Upper Bazar Textile & Garment House |
| **Admin** | `admin@resellx.in` | `Admin@ReSellX2026` | Configured via `SEED_ADMIN_*` env vars |

> **Note:** Newly registered Seller accounts start with `verification_status = "pending"` and must be approved by an Admin inside the **Admin Dashboard â†’ Sellers** tab before publishing products.

---

## 5. Running Tests

### Backend Tests (Pytest)
```bash
cd backend
python -m pytest -v tests/test_api.py
```

### Frontend TypeScript Check, Build & Unit Tests
```bash
npm run lint
npm run build
npx tsx --test src/utils/pricingAndRules.test.ts
```

---

## 6. Compliance & MVP Notes

- **Payments:** Orders use **Cash on Pickup** or **Simulated Checkout** for the MVP; no real payment gateway charges are processed.
- **Food Safety:** Food surplus listings validate expiry and best-before dates and reject expired or prohibited items. Applicable **FSSAI** registration, labeling, and hygiene compliance requirements must be verified before commercial launch.
- **AI Engine Disclosure:** The initial Smart Pricing Engine is a transparent **rule-based** assistant (not a trained ML model). Buyer Matching uses `M = 0.40C + 0.30L + 0.20Q + 0.10P` and supplements sparse user history with clearly labelled synthetic Ranchi demo profiles.

---

## Troubleshooting

- **Windows Application Control blocks `.exe` in `.venv\Scripts\`:** Always invoke tools via Python module mode: `.\.venv\Scripts\python.exe -m uvicorn ...`, `python -m alembic ...`, and `python -m pytest ...`.
- **Frontend cannot reach backend:** Ensure FastAPI is running on port `8000` and Vite is running on port `3000`. Check `CORS_ORIGINS` in `backend/.env` if running on a custom port.
- **PostgreSQL connection refused:** Verify PostgreSQL service is running and credentials in `backend/.env` match, or switch temporarily to `DATABASE_URL=sqlite:///./resellx_dev.db`.
- **"Request failed (404)" on deployed site:** The backend is not deployed or `VITE_API_BASE_URL` environment variable is not set in Vercel. See [DEPLOYMENT.md](./DEPLOYMENT.md) for deployment instructions.
- **CORS errors in production:** Ensure the backend's `CORS_ORIGINS` environment variable includes your Vercel frontend URL.

