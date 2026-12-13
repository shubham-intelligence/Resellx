# 🏗️ ReSellX Architecture

## System Overview

ReSellX is a **full-stack marketplace application** with three main components:

```
┌─────────────────┐         ┌─────────────────┐         ┌─────────────────┐
│                 │         │                 │         │                 │
│   FRONTEND      │────────▶│    BACKEND      │────────▶│   DATABASE      │
│   (Vercel)      │         │   (Railway)     │         │  (PostgreSQL)   │
│                 │         │                 │         │                 │
│  React + Vite   │         │ FastAPI Python  │         │   User Data     │
│  TypeScript     │         │  REST API       │         │   Products      │
│  Tailwind CSS   │         │  JWT Auth       │         │   Orders        │
│                 │         │                 │         │                 │
└─────────────────┘         └─────────────────┘         └─────────────────┘
      (Static)                 (Dynamic)                    (Persistent)
```

---

## Component Details

### 🎨 Frontend (Vercel)

**Technology**: React 19, TypeScript, Vite, Tailwind CSS v4

**Location**: Root directory (`/src`, `/public`, `package.json`)

**Responsibilities**:
- User interface (Buyer Storefront, Seller Dashboard, Admin Panel)
- Form handling and validation
- API calls to backend
- State management
- Routing and navigation
- Theme switching (5 themes, dark/light mode)
- Multi-language support (English/Hindi)

**Deployment**: Vercel (Static Site Hosting)

**Environment Variables**:
- `VITE_API_BASE_URL`: Backend API URL (e.g., `https://backend.railway.app/api`)

---

### ⚙️ Backend (Railway)

**Technology**: Python 3.12, FastAPI, SQLAlchemy, Pydantic

**Location**: `/backend` directory

**Responsibilities**:
- RESTful API endpoints
- User authentication (JWT tokens)
- Business logic
- Database operations (CRUD)
- File uploads
- AI pricing engine
- Order processing
- Admin operations

**Key Files**:
- `app/main.py`: FastAPI application entry point
- `app/routes/`: API endpoint definitions
- `app/models/`: Database models (SQLAlchemy)
- `app/schemas/`: Data validation (Pydantic)
- `app/services/`: Business logic
- `alembic/`: Database migrations

**Deployment**: Railway (Python + PostgreSQL hosting)

**Environment Variables**:
- `DATABASE_URL`: PostgreSQL connection string (auto-set by Railway)
- `JWT_SECRET_KEY`: Secret key for JWT tokens
- `CORS_ORIGINS`: Allowed frontend URLs
- `DEBUG`: Enable/disable debug mode
- `APP_ENV`: Environment (development/production)

---

### 🗄️ Database (PostgreSQL)

**Technology**: PostgreSQL 15+

**Location**: Railway-hosted PostgreSQL instance

**Schema** (11 core tables):
1. `users`: User accounts (buyers, sellers, admins)
2. `sellers`: Seller business profiles
3. `products`: Product listings
4. `cart_items`: Shopping cart items
5. `orders`: Order records
6. `order_items`: Items within orders
7. `reviews`: Seller reviews and ratings
8. `wishlist`: User wishlist items
9. `password_reset_tokens`: Password reset tokens
10. `product_images`: Product image references
11. `audit_logs`: System activity logs

**Migrations**: Managed by Alembic (`backend/alembic/`)

---

## Data Flow

### Example: User Login

```
1. User enters credentials in Frontend
   ↓
2. Frontend sends POST request to /api/auth/login
   ↓
3. Backend validates credentials against Database
   ↓
4. Backend generates JWT token
   ↓
5. Backend returns token + user session to Frontend
   ↓
6. Frontend stores token in localStorage
   ↓
7. Frontend uses token for subsequent API requests
```

### Example: Product Listing

```
1. User visits storefront (Frontend)
   ↓
2. Frontend requests GET /api/products
   ↓
3. Backend queries Database for active products
   ↓
4. Backend returns product list (JSON)
   ↓
5. Frontend renders product cards
```

---

## API Architecture

### REST Endpoints

**Authentication** (`/api/auth`):
- `POST /auth/register`: Create new user account
- `POST /auth/login`: Authenticate user
- `GET /auth/me`: Get current user session
- `POST /auth/logout`: End user session

**Products** (`/api/products`):
- `GET /products`: List all products (with filters)
- `GET /products/{id}`: Get single product
- `POST /products`: Create new product (seller only)
- `PUT /products/{id}`: Update product (seller only)
- `DELETE /products/{id}`: Delete product (seller only)

**Cart & Orders** (`/api/cart`, `/api/orders`):
- `GET /cart`: Get user's cart
- `POST /cart/items`: Add item to cart
- `POST /orders`: Place order
- `GET /orders/my`: Get user's orders

**Admin** (`/api/admin`):
- `GET /admin/dashboard`: Get admin metrics
- `GET /admin/users`: List all users
- `GET /admin/sellers`: Manage sellers
- `PATCH /admin/sellers/{id}/verification`: Verify seller

**AI Features** (`/api/ai`):
- `POST /ai/price`: Get smart pricing suggestion
- `GET /ai/matches/{id}`: Get buyer matches for product
- `GET /ai/recommendations`: Get personalized recommendations

---

## Security

### Authentication Flow

1. **Registration**: User creates account → Password hashed with Argon2 → Stored in database
2. **Login**: User enters credentials → Backend verifies hash → Issues JWT token
3. **Authorization**: Each request includes JWT token in `Authorization` header
4. **Token Validation**: Backend verifies token signature and expiration
5. **Role-Based Access**: Backend checks user role (buyer/seller/admin) before allowing operations

### Security Measures

- ✅ Password hashing (Argon2)
- ✅ JWT tokens (1440 min expiration)
- ✅ CORS protection
- ✅ SQL injection prevention (SQLAlchemy ORM)
- ✅ Input validation (Pydantic)
- ✅ Role-based access control
- ✅ HTTPS/SSL (automatic on Vercel + Railway)

---

## Deployment Architecture

### Development (Local)

```
Frontend (localhost:3000) ──proxy──▶ Backend (localhost:8000) ──▶ PostgreSQL (local)
```

### Production (Cloud)

```
Frontend (vercel.app) ──HTTPS──▶ Backend (railway.app) ──▶ PostgreSQL (Railway)
        │                              │
        │                              │
    CDN Edge                      App Instance
   (Global)                      (US/Europe)
```

---

## Technology Choices - Why?

| Component | Technology | Why? |
|-----------|------------|------|
| **Frontend Framework** | React 19 | Modern, component-based, large ecosystem |
| **Build Tool** | Vite | Fast builds, hot module replacement |
| **Styling** | Tailwind CSS | Utility-first, rapid development |
| **Language** | TypeScript | Type safety, better IDE support |
| **Backend Framework** | FastAPI | Fast, automatic API docs, async support |
| **Database** | PostgreSQL | Reliable, ACID compliant, powerful queries |
| **ORM** | SQLAlchemy | Python standard, migration support |
| **Frontend Host** | Vercel | Automatic deployments, CDN, free tier |
| **Backend Host** | Railway | Easy Python deployment, managed PostgreSQL |

---

## Scaling Considerations

### Current Architecture (MVP)

- ✅ Handles 100-1000 concurrent users
- ✅ Single backend instance
- ✅ Single database instance
- ✅ Static frontend (CDN distributed)

### Future Scaling Options

**When you grow**:
1. **Database**: Add read replicas for queries
2. **Backend**: Add more Railway instances (horizontal scaling)
3. **Cache**: Add Redis for session/cart caching
4. **CDN**: Already handled by Vercel
5. **Storage**: Move uploads to S3/Cloudinary
6. **Search**: Add Elasticsearch for product search

---

## Development Workflow

```
1. Developer writes code locally
   ↓
2. Tests locally (npm run dev + python -m uvicorn)
   ↓
3. Commits to Git: git commit -m "feature X"
   ↓
4. Pushes to GitHub: git push origin main
   ↓
5. Vercel auto-detects push → Deploys frontend
   ↓
6. Railway auto-detects push → Deploys backend
   ↓
7. Changes live in ~2 minutes! 🚀
```

---

## Monitoring & Logs

### Frontend (Vercel)
- **Build Logs**: Vercel Dashboard → Deployments
- **Runtime Logs**: Browser Console (F12)
- **Analytics**: Vercel Analytics (optional)

### Backend (Railway)
- **Build Logs**: Railway Dashboard → Deployments
- **Runtime Logs**: Railway Dashboard → Logs tab
- **Metrics**: CPU, Memory, Network usage

### Database (Railway)
- **Connection Logs**: Railway PostgreSQL logs
- **Query Performance**: pgAdmin or Railway CLI

---

## File Structure Summary

```
ReSellX/
├── src/                    # Frontend React code
├── public/                 # Static assets
├── backend/                # Python FastAPI backend
│   ├── app/               # Backend application
│   ├── alembic/           # Database migrations
│   └── requirements.txt   # Python dependencies
├── package.json           # Frontend dependencies
├── vite.config.ts         # Vite configuration
├── vercel.json            # Vercel deployment config
├── QUICK_START.md         # 10-minute deployment guide
├── RAILWAY_DEPLOY.md      # Detailed Railway guide
└── README.md              # Project documentation
```

---

## Support & Resources

- **Frontend Docs**: React, Vite, Tailwind CSS
- **Backend Docs**: FastAPI, SQLAlchemy, Pydantic
- **Deployment Docs**: QUICK_START.md, RAILWAY_DEPLOY.md
- **API Docs**: Visit `/docs` on your deployed backend

---

**This architecture is production-ready, scalable, and follows industry best practices.** 🚀
