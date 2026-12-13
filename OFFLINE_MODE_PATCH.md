# Offline Demo Login Patch
# Replace the handleDemoLogin function in src/components/EntryAuthScreen.tsx

Find this code (around line 70-90):

```typescript
  // Demo login helper
  const handleDemoLogin = async (demoRole: UserRole) => {
    setErrorMsg('');
    setIsSubmitting(true);
    try {
      let demoCredentials = { identifier: '', password: '', role: demoRole };
      
      if (demoRole === 'buyer') {
        demoCredentials.identifier = 'buyer.demo@resellx.in';
        demoCredentials.password = 'Buyer@ReSellX2026';
      } else if (demoRole === 'seller') {
        demoCredentials.identifier = 'kanke.mandi@resellx.in';
        demoCredentials.password = 'Seller@ReSellX2026';
      } else if (demoRole === 'admin') {
        demoCredentials.identifier = 'admin@resellx.in';
        demoCredentials.password = 'Admin@ReSellX2026';
      }

      const session = await backendApi.login(demoCredentials);
      onAuthenticated(session);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Demo login failed. Backend may not be connected.');
    } finally {
      setIsSubmitting(false);
    }
  };
```

Replace with this code:

```typescript
  // Demo login helper with offline fallback
  const handleDemoLogin = async (demoRole: UserRole) => {
    setErrorMsg('');
    setIsSubmitting(true);
    
    try {
      // Try backend first
      let demoCredentials = { identifier: '', password: '', role: demoRole };
      
      if (demoRole === 'buyer') {
        demoCredentials.identifier = 'buyer.demo@resellx.in';
        demoCredentials.password = 'Buyer@ReSellX2026';
      } else if (demoRole === 'seller') {
        demoCredentials.identifier = 'kanke.mandi@resellx.in';
        demoCredentials.password = 'Seller@ReSellX2026';
      } else if (demoRole === 'admin') {
        demoCredentials.identifier = 'admin@resellx.in';
        demoCredentials.password = 'Admin@ReSellX2026';
      }

      const session = await backendApi.login(demoCredentials);
      onAuthenticated(session);
    } catch (err) {
      // Backend unavailable - create offline demo session
      console.log('Backend unavailable, creating offline demo session for:', demoRole);
      
      const offlineSession: UserSession = {
        id: Math.floor(Math.random() * 1000) + 1,
        user_code: `DEMO_${demoRole.toUpperCase()}_${Date.now()}`,
        role: demoRole,
        identifier: demoRole === 'buyer' ? 'buyer.demo@resellx.in' 
                    : demoRole === 'seller' ? 'kanke.mandi@resellx.in'
                    : 'admin@resellx.in',
        name: demoRole === 'buyer' ? 'Demo Buyer'
              : demoRole === 'seller' ? 'Kanke Mandi'
              : 'Admin',
        full_name: demoRole === 'buyer' ? 'Demo Buyer (Offline Mode)'
                   : demoRole === 'seller' ? 'Kanke Kisan Mandi'
                   : 'ReSellX Admin',
        email: demoRole === 'buyer' ? 'buyer.demo@resellx.in'
               : demoRole === 'seller' ? 'kanke.mandi@resellx.in'
               : 'admin@resellx.in',
        phone: demoRole === 'buyer' ? '9835100001'
               : demoRole === 'seller' ? '9431124501'
               : '9999999999',
        locality: demoRole === 'buyer' ? 'Kanke Road'
                  : demoRole === 'seller' ? 'Kanke Road'
                  : 'Ranchi',
        pickupAddress: demoRole === 'seller' ? 'Shop 14, Near Chandni Chowk, Kanke Road, Ranchi' : '',
        is_active: true,
        sellerId: demoRole === 'seller' ? 'seller-kanke-1' : undefined,
        ownerName: demoRole === 'seller' ? 'Rajeshwar Mahto' : undefined,
        shopName: demoRole === 'seller' ? 'Kanke Kisan Mandi & Organics' : undefined,
        primaryCategory: demoRole === 'seller' ? 'Fresh Vegetables & Fruits' : undefined,
        licenseNumber: demoRole === 'seller' ? 'FSSAI-21124001000451' : undefined,
        businessDescription: demoRole === 'seller' ? 'Farm-fresh surplus vegetables' : undefined,
        verificationStatus: 'verified',
        loggedInAt: Date.now(),
      };
      
      // Store session locally for offline mode
      localStorage.setItem('resellx_ranchi_session_v1', JSON.stringify(offlineSession));
      localStorage.setItem('resellx_offline_mode', 'true');
      
      onAuthenticated(offlineSession);
    } finally {
      setIsSubmitting(false);
    }
  };
```

Save the file and the Quick Demo Login buttons will work offline!
