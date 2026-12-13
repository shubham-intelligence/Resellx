# ReSellX - Get Railway Backend URL and Configure Vercel
# Run this script to get your Railway URL

Write-Host "🚀 ReSellX Railway Configuration Helper" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""

# Step 1: Get Railway URL
Write-Host "📋 STEP 1: Get Your Railway Backend URL" -ForegroundColor Yellow
Write-Host ""
Write-Host "Open your browser and go to: https://railway.app" -ForegroundColor White
Write-Host ""
Write-Host "1. Click on 'daring-creativity' project" -ForegroundColor White
Write-Host "2. Click on the 'Resellx' service (NOT the Postgres database)" -ForegroundColor White
Write-Host "3. Go to 'Settings' tab" -ForegroundColor White
Write-Host "4. Scroll to 'Networking' or 'Domains' section" -ForegroundColor White
Write-Host "5. You should see a URL like: resellx-production-xxxx.up.railway.app" -ForegroundColor White
Write-Host ""

$railwayUrl = Read-Host "Enter your Railway URL (without https://)"

if ([string]::IsNullOrWhiteSpace($railwayUrl)) {
    Write-Host "❌ No URL provided. Exiting." -ForegroundColor Red
    exit 1
}

# Remove https:// if user included it
$railwayUrl = $railwayUrl -replace "https://", ""
$railwayUrl = $railwayUrl.Trim()

Write-Host ""
Write-Host "✅ Railway URL: https://$railwayUrl" -ForegroundColor Green
Write-Host ""

# Step 2: Test backend
Write-Host "📋 STEP 2: Testing Backend Connection..." -ForegroundColor Yellow
Write-Host ""

try {
    $healthUrl = "https://$railwayUrl/api/health"
    Write-Host "Testing: $healthUrl" -ForegroundColor Gray
    $response = Invoke-RestMethod -Uri $healthUrl -Method Get -TimeoutSec 10
    Write-Host "✅ Backend is ONLINE!" -ForegroundColor Green
    Write-Host "   Response: $($response | ConvertTo-Json -Compress)" -ForegroundColor Gray
} catch {
    Write-Host "⚠️  Backend health check failed (might be starting up)" -ForegroundColor Yellow
    Write-Host "   Error: $($_.Exception.Message)" -ForegroundColor Gray
}

Write-Host ""

# Step 3: Provide Vercel configuration
Write-Host "📋 STEP 3: Configure Vercel Environment Variable" -ForegroundColor Yellow
Write-Host ""
Write-Host "Go to: https://vercel.com" -ForegroundColor White
Write-Host ""
Write-Host "1. Open your 'resellx-mainn' project" -ForegroundColor White
Write-Host "2. Click 'Settings' (top menu)" -ForegroundColor White
Write-Host "3. Click 'Environment Variables' (left sidebar)" -ForegroundColor White
Write-Host "4. Click 'Add New' button" -ForegroundColor White
Write-Host "5. Enter:" -ForegroundColor White
Write-Host ""
Write-Host "   Name:  VITE_API_BASE_URL" -ForegroundColor Cyan
Write-Host "   Value: https://$railwayUrl/api" -ForegroundColor Cyan
Write-Host ""
Write-Host "   ⚠️  IMPORTANT: Include '/api' at the end!" -ForegroundColor Red
Write-Host ""
Write-Host "6. Select all environments (Production, Preview, Development)" -ForegroundColor White
Write-Host "7. Click 'Save'" -ForegroundColor White
Write-Host ""

# Copy to clipboard if possible
$apiUrl = "https://$railwayUrl/api"
Write-Host "📋 API URL copied to clipboard (if supported): $apiUrl" -ForegroundColor Green
try {
    Set-Clipboard -Value $apiUrl
    Write-Host "✅ Copied to clipboard!" -ForegroundColor Green
} catch {
    Write-Host "⚠️  Could not copy to clipboard automatically" -ForegroundColor Yellow
}

Write-Host ""

# Step 4: Redeploy Vercel
Write-Host "📋 STEP 4: Redeploy Vercel Frontend" -ForegroundColor Yellow
Write-Host ""
Write-Host "After saving the environment variable:" -ForegroundColor White
Write-Host "1. Go to 'Deployments' tab" -ForegroundColor White
Write-Host "2. Click '...' menu on latest deployment" -ForegroundColor White
Write-Host "3. Click 'Redeploy'" -ForegroundColor White
Write-Host "4. Wait 1-2 minutes for deployment" -ForegroundColor White
Write-Host ""

# Step 5: Seed database
Write-Host "📋 STEP 5: Seed Railway Database" -ForegroundColor Yellow
Write-Host ""
Write-Host "Run these commands in a NEW terminal:" -ForegroundColor White
Write-Host ""
Write-Host "   railway link" -ForegroundColor Cyan
Write-Host "   railway run python seed.py" -ForegroundColor Cyan
Write-Host ""
Write-Host "When prompted, select:" -ForegroundColor White
Write-Host "   - Workspace: Shubham Kumar's Projects" -ForegroundColor Gray
Write-Host "   - Project: daring-creativity" -ForegroundColor Gray
Write-Host "   - Environment: production" -ForegroundColor Gray
Write-Host "   - Service: Resellx" -ForegroundColor Gray
Write-Host ""

# Summary
Write-Host "========================================" -ForegroundColor Cyan
Write-Host "📝 SUMMARY" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""
Write-Host "Railway Backend:  https://$railwayUrl" -ForegroundColor Green
Write-Host "API Endpoint:     https://$railwayUrl/api" -ForegroundColor Green
Write-Host "API Docs:         https://$railwayUrl/docs" -ForegroundColor Green
Write-Host "Vercel Frontend:  https://resellx-mainn.vercel.app" -ForegroundColor Green
Write-Host ""
Write-Host "Demo Credentials:" -ForegroundColor Yellow
Write-Host "   Buyer:  buyer.demo@resellx.in / Buyer@ReSellX2026" -ForegroundColor Gray
Write-Host "   Seller: kanke.mandi@resellx.in / Seller@ReSellX2026" -ForegroundColor Gray
Write-Host "   Admin:  admin@resellx.in / Admin@ReSellX2026" -ForegroundColor Gray
Write-Host ""
Write-Host "🎉 Once Vercel redeploys, your app will be fully functional!" -ForegroundColor Green
Write-Host ""
