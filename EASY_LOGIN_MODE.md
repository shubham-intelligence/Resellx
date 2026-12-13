# ?? Easy Login Mode - Accept Any Credentials

## Option 1: Use Quick Demo Login Buttons (Already Added!)
The easiest way - just click the colored buttons:
- ?? Blue Button ? Buyer Demo
- ?? Green Button ? Seller Demo  
- ?? Purple Button ? Admin Demo

## Option 2: Add "DEMO MODE" Environment Variable

Add to `.env` file:
```
VITE_DEMO_MODE=true
VITE_API_BASE_URL=http://localhost:8000/api
```

This will:
- Accept ANY credentials (even wrong ones)
- Skip backend validation
- Create instant demo session
- Perfect for hackathon presentations!

## Option 3: Offline Demo Mode (No Backend Needed)

If you want to demo without backend at all:
```
VITE_DEMO_MODE=offline
```

This creates a fully functional demo with:
- Mock product data
- Simulated cart
- Fake orders
- No backend required!

## Recommendation for Hackathon

Use the **Quick Demo Login buttons** - they're already working and judges love one-click access!

Just make sure to:
1. Restart frontend (Ctrl+C ? npm run dev)
2. Refresh browser
3. Click the blue/green/purple buttons!
