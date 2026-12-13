# ReSellX - Seed Railway Database
# Run this after linking Railway project

Write-Host "🌱 ReSellX Database Seeding Script" -ForegroundColor Cyan
Write-Host "===================================" -ForegroundColor Cyan
Write-Host ""

# Check if railway is linked
Write-Host "Checking Railway connection..." -ForegroundColor Yellow
$status = railway status 2>&1

if ($status -match "No linked project") {
    Write-Host "⚠️  No Railway project linked!" -ForegroundColor Red
    Write-Host ""
    Write-Host "Please run: railway link" -ForegroundColor Yellow
    Write-Host ""
    Write-Host "When prompted, select:" -ForegroundColor White
    Write-Host "   - Workspace: Shubham Kumar's Projects" -ForegroundColor Gray
    Write-Host "   - Project: daring-creativity" -ForegroundColor Gray
    Write-Host "   - Environment: production" -ForegroundColor Gray
    Write-Host "   - Service: Resellx" -ForegroundColor Gray
    Write-Host ""
    exit 1
}

Write-Host "✅ Railway project linked!" -ForegroundColor Green
Write-Host ""

# Run migrations
Write-Host "📋 Step 1: Running database migrations..." -ForegroundColor Yellow
Write-Host ""
railway run python -m alembic upgrade head

if ($LASTEXITCODE -eq 0) {
    Write-Host "✅ Migrations completed!" -ForegroundColor Green
} else {
    Write-Host "❌ Migration failed!" -ForegroundColor Red
    exit 1
}

Write-Host ""

# Seed database
Write-Host "📋 Step 2: Seeding database with demo data..." -ForegroundColor Yellow
Write-Host ""
railway run python seed.py

if ($LASTEXITCODE -eq 0) {
    Write-Host ""
    Write-Host "✅ Database seeded successfully!" -ForegroundColor Green
    Write-Host ""
    Write-Host "Demo Credentials:" -ForegroundColor Yellow
    Write-Host "   Buyer:  buyer.demo@resellx.in / Buyer@ReSellX2026" -ForegroundColor Gray
    Write-Host "   Seller: kanke.mandi@resellx.in / Seller@ReSellX2026" -ForegroundColor Gray
    Write-Host "   Admin:  admin@resellx.in / Admin@ReSellX2026" -ForegroundColor Gray
    Write-Host ""
    Write-Host "🎉 Your Railway backend is ready!" -ForegroundColor Green
} else {
    Write-Host "❌ Seeding failed!" -ForegroundColor Red
    exit 1
}
