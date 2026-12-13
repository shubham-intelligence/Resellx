# OFFLINE MODE WITH MOCK PRODUCTS - SUMMARY

## What I Created:

1. Created `src/services/mockProducts.ts` with 6 dummy products:
   - Fresh Tomatoes (Vegetables)
   - Denim Jeans (Fashion)
   - Basmati Rice (Grocery)
   - Study Table (Furniture)
   - Fresh Bread (Bakery)
   - LED Bulb (Electronics)

2. Added import to backendApi.ts

## What Still Needs to Be Done:

Modify the `listProducts` function in `src/services/backendApi.ts` (around line 525):

Replace:
```typescript
async listProducts(params?: {...}) {
  const search = new URLSearchParams();
  ...
  return request<BackendProduct[]>(`/products${qs ? `?${qs}` : ''}`);
},
```

With:
```typescript
async listProducts(params?: {...}) {
  try {
    const search = new URLSearchParams();
    if (params) {
      Object.entries(params).forEach(([k, v]) => {
        if (v !== undefined && v !== null && v !== '') {
          search.set(k, String(v));
        }
      });
    }
    const qs = search.toString();
    return await request<BackendProduct[]>(`/products${qs ? `?${qs}` : ''}`);
  } catch (err) {
    // Backend failed - use mock products
    console.log('Using mock products (offline mode)');
    localStorage.setItem('resellx_offline_mode', 'true');
    
    let products = [...MOCK_PRODUCTS];
    
    // Apply filters
    if (params?.category) products = products.filter(p => p.category === params.category);
    if (params?.locality) products = products.filter(p => p.locality === params.locality);
    if (params?.q) {
      const query = params.q.toLowerCase();
      products = products.filter(p => 
        p.titleEn.toLowerCase().includes(query) ||
        p.description.toLowerCase().includes(query)
      );
    }
    
    return products;
  }
},
```

This will show 6 products when backend is unavailable!
