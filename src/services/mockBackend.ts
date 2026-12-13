// Complete Mock Backend for Demo Deployment
// This provides full functionality without needing a separate backend server

import type {
  UserSession,
  BackendProduct,
  CartState,
  BackendOrder,
  NewProductPayload,
  SellerDashboardMetrics,
  AdminDashboardMetrics,
  AdminUserRecord,
  BackendSellerProfile,
  OrderStatus,
  AIPriceResponse,
  ProductMatchesResponse,
  ReviewItem,
} from './backendApi';

// In-memory storage (resets on page reload)
let mockStorage = {
  users: [] as any[],
  products: [] as BackendProduct[],
  cart: [] as any[],
  orders: [] as BackendOrder[],
  wishlist: [] as string[],
  currentUser: null as UserSession | null,
  token: null as string | null,
};

// Demo products
const demoProducts: BackendProduct[] = [
  {
    id: 'prod-1',
    dbId: 1,
    titleEn: 'Organic Rice (25kg Bag)',
    titleHi: 'जैविक चावल (25 किलो बैग)',
    description: 'High-quality organic rice from Kanke Mandi. Perfect condition, slight packaging damage.',
    category: 'Food & Beverages',
    locality: 'Kanke',
    sellingPrice: 1200,
    mrp: 1500,
    purchaseCost: 1000,
    minFloor: 1000,
    maxCeiling: 1500,
    discountPercent: 20,
    imageUrl: '/placeholder-food.jpg',
    backupImageUrl: '/placeholder-food.jpg',
    unitMode: 'piece',
    unitType: 'kg',
    unitQuantity: 25,
    stockCount: 50,
    soldCount: 10,
    inventoryAge: '1-6 months',
    conditionGrade: 'Good',
    isFood: true,
    expiryDate: '2027-12-31',
    fulfillmentTypes: ['Self-Pickup'],
    sellerId: 'seller-1',
    sellerName: 'Kanke Kisan Mandi',
    sellerLocalityAddress: 'Kanke, Ranchi',
    sellerPhone: '9431124501',
    sellerVerified: true,
    status: 'active',
    approved: true,
    listedAt: Date.now() - 86400000,
  },
  {
    id: 'prod-2',
    dbId: 2,
    titleEn: 'Cotton T-Shirts (Bulk 50 pieces)',
    titleHi: 'कॉटन टी-शर्ट्स (50 पीस)',
    description: 'Surplus cotton t-shirts from last season. Various sizes and colors.',
    category: 'Fashion & Apparel',
    locality: 'Main Road',
    sellingPrice: 2500,
    mrp: 5000,
    purchaseCost: 2000,
    minFloor: 2000,
    maxCeiling: 5000,
    discountPercent: 50,
    imageUrl: '/placeholder-fashion.jpg',
    backupImageUrl: '/placeholder-fashion.jpg',
    unitMode: 'bulk',
    unitType: 'piece',
    unitQuantity: 50,
    stockCount: 20,
    soldCount: 5,
    inventoryAge: '6-12 months',
    conditionGrade: 'Excellent',
    isFood: false,
    fulfillmentTypes: ['Self-Pickup', 'Local Delivery'],
    sellerId: 'seller-2',
    sellerName: 'Upper Bazar Textile',
    sellerLocalityAddress: 'Main Road, Ranchi',
    sellerPhone: '9934133409',
    sellerVerified: true,
    status: 'active',
    approved: true,
    listedAt: Date.now() - 172800000,
  },
  {
    id: 'prod-3',
    dbId: 3,
    titleEn: 'LED Bulbs (20W, Pack of 10)',
    titleHi: 'एलईडी बल्ब (20W, 10 का पैक)',
    description: 'Energy-efficient LED bulbs. Slight packaging damage, all bulbs working.',
    category: 'Electronics',
    locality: 'Lalpur',
    sellingPrice: 800,
    mrp: 1200,
    purchaseCost: 600,
    minFloor: 600,
    maxCeiling: 1200,
    discountPercent: 33,
    imageUrl: '/placeholder-electronics.jpg',
    backupImageUrl: '/placeholder-electronics.jpg',
    unitMode: 'bulk',
    unitType: 'piece',
    unitQuantity: 10,
    stockCount: 100,
    soldCount: 25,
    inventoryAge: '1-6 months',
    conditionGrade: 'Good',
    isFood: false,
    fulfillmentTypes: ['Self-Pickup', 'Local Delivery'],
    sellerId: 'seller-3',
    sellerName: 'Lalpur Electronics',
    sellerLocalityAddress: 'Lalpur, Ranchi',
    sellerPhone: '9835100011',
    sellerVerified: true,
    status: 'active',
    approved: true,
    listedAt: Date.now() - 259200000,
  },
];

// Initialize demo products
mockStorage.products = [...demoProducts];

// Demo user accounts
const demoUsers = {
  buyer: {
    id: 1,
    user_code: 'BYR-001',
    role: 'buyer' as const,
    identifier: 'buyer.demo@resellx.in',
    name: 'Demo Buyer',
    full_name: 'Demo Buyer',
    email: 'buyer.demo@resellx.in',
    phone: '9835100001',
    locality: 'Lalpur',
    pickupAddress: 'Lalpur, Ranchi, Jharkhand',
    is_active: true,
    loggedInAt: Date.now(),
  },
  seller: {
    id: 2,
    user_code: 'SLR-001',
    role: 'seller' as const,
    identifier: 'kanke.mandi@resellx.in',
    name: 'Kanke Kisan Mandi',
    full_name: 'Ram Kumar',
    email: 'kanke.mandi@resellx.in',
    phone: '9431124501',
    locality: 'Kanke',
    pickupAddress: 'Kanke Mandi, Ranchi',
    is_active: true,
    sellerId: 'seller-1',
    shopName: 'Kanke Kisan Mandi & Organics',
    primaryCategory: 'Food & Beverages',
    verificationStatus: 'verified' as const,
    loggedInAt: Date.now(),
  },
  admin: {
    id: 3,
    user_code: 'ADM-001',
    role: 'admin' as const,
    identifier: 'admin@resellx.in',
    name: 'Admin',
    full_name: 'Ranchi Marketplace Admin',
    email: 'admin@resellx.in',
    phone: '9999999999',
    locality: 'Ranchi',
    pickupAddress: 'Ranchi, Jharkhand',
    is_active: true,
    loggedInAt: Date.now(),
  },
};

function delay(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export const mockBackend = {
  async login(identifier: string, password: string, role?: string) {
    await delay(500);

    // Check demo credentials
    if (
      (identifier === 'buyer.demo@resellx.in' || identifier === '9835100001') &&
      password === 'Buyer@ReSellX2026'
    ) {
      const session = { ...demoUsers.buyer };
      mockStorage.currentUser = session;
      mockStorage.token = 'mock_token_' + Date.now();
      return { access_token: mockStorage.token, session };
    }

    if (
      (identifier === 'kanke.mandi@resellx.in' || identifier === '9431124501') &&
      password === 'Seller@ReSellX2026'
    ) {
      const session = { ...demoUsers.seller };
      mockStorage.currentUser = session;
      mockStorage.token = 'mock_token_' + Date.now();
      return { access_token: mockStorage.token, session };
    }

    if (identifier === 'admin@resellx.in' && password === 'Admin@ReSellX2026') {
      const session = { ...demoUsers.admin };
      mockStorage.currentUser = session;
      mockStorage.token = 'mock_token_' + Date.now();
      return { access_token: mockStorage.token, session };
    }

    throw new Error('Invalid credentials. Try: buyer.demo@resellx.in / Buyer@ReSellX2026');
  },

  async getMe() {
    await delay(300);
    if (!mockStorage.currentUser) {
      throw new Error('Not authenticated');
    }
    return mockStorage.currentUser;
  },

  async logout() {
    await delay(200);
    mockStorage.currentUser = null;
    mockStorage.token = null;
    mockStorage.cart = [];
    mockStorage.wishlist = [];
  },

  async listProducts(params?: any) {
    await delay(400);
    let products = [...mockStorage.products];

    if (params?.q) {
      const query = params.q.toLowerCase();
      products = products.filter(
        (p) =>
          p.titleEn.toLowerCase().includes(query) ||
          p.description.toLowerCase().includes(query) ||
          p.category.toLowerCase().includes(query)
      );
    }

    if (params?.category && params.category !== 'All Local Deals') {
      products = products.filter((p) => p.category === params.category);
    }

    if (params?.locality && params.locality !== 'All Ranchi') {
      products = products.filter((p) => p.locality === params.locality);
    }

    return products;
  },

  async getProduct(productId: string) {
    await delay(300);
    const product = mockStorage.products.find((p) => p.id === productId);
    if (!product) throw new Error('Product not found');
    return product;
  },

  async getCart(): Promise<CartState> {
    await delay(300);
    const items = mockStorage.cart.map((item) => ({
      id: item.id,
      productId: item.productId,
      quantity: item.quantity,
      product: mockStorage.products.find((p) => p.id === item.productId)!,
    }));

    const subtotal = items.reduce(
      (sum, item) => sum + item.product.sellingPrice * item.quantity,
      0
    );

    return {
      items,
      subtotal,
      totalItems: items.reduce((sum, item) => sum + item.quantity, 0),
    };
  },

  async addToCart(productId: string, quantity: number) {
    await delay(300);
    const existing = mockStorage.cart.find((item) => item.productId === productId);
    if (existing) {
      existing.quantity += quantity;
    } else {
      mockStorage.cart.push({
        id: mockStorage.cart.length + 1,
        productId,
        quantity,
      });
    }
    return this.getCart();
  },

  async updateCartQuantity(productId: string | number, quantity: number) {
    await delay(300);
    const item = mockStorage.cart.find((item) => item.productId === productId);
    if (item) {
      item.quantity = quantity;
    }
    return this.getCart();
  },

  async clearCart() {
    await delay(200);
    mockStorage.cart = [];
    return this.getCart();
  },

  async getWishlist() {
    await delay(300);
    return [...mockStorage.wishlist];
  },

  async toggleWishlist(productId: string) {
    await delay(300);
    const index = mockStorage.wishlist.indexOf(productId);
    if (index > -1) {
      mockStorage.wishlist.splice(index, 1);
    } else {
      mockStorage.wishlist.push(productId);
    }
    return [...mockStorage.wishlist];
  },

  async placeOrder(payload: any): Promise<BackendOrder[]> {
    await delay(500);
    const cart = await this.getCart();

    const order: BackendOrder = {
      id: 'ORD-' + Date.now(),
      dbId: mockStorage.orders.length + 1,
      sellerId: cart.items[0].product.sellerId,
      sellerName: cart.items[0].product.sellerName,
      items: cart.items.map((item) => ({
        productId: item.product.id,
        titleEn: item.product.titleEn,
        titleHi: item.product.titleHi,
        imageUrl: item.product.imageUrl,
        locality: item.product.locality,
        unitPrice: item.product.sellingPrice,
        mrp: item.product.mrp,
        quantity: item.quantity,
        unitType: item.product.unitType,
        unitQuantity: item.product.unitQuantity,
        sellerId: item.product.sellerId,
        sellerName: item.product.sellerName,
        sellerLocalityAddress: item.product.sellerLocalityAddress,
        sellerPhone: item.product.sellerPhone,
      })),
      fulfillmentMode: payload.fulfillmentMode,
      paymentMethod: payload.paymentMethod || 'Cash on Pickup',
      paymentStatus: 'Pending',
      paymentNote: 'Mock order - no real payment processed',
      deliveryFee: 0,
      subtotal: cart.subtotal,
      totalAmount: cart.subtotal,
      buyerName: payload.buyerName,
      buyerPhone: payload.buyerPhone,
      deliveryLocality: payload.deliveryLocality,
      deliveryAddress: payload.deliveryAddress,
      status: 'Pending',
      placedAt: Date.now(),
    };

    mockStorage.orders.push(order);
    mockStorage.cart = [];

    return [order];
  },

  async getMyOrders() {
    await delay(300);
    return [...mockStorage.orders];
  },

  async getSellerDashboard(): Promise<SellerDashboardMetrics> {
    await delay(400);
    return {
      totalListings: mockStorage.products.length,
      activeListings: mockStorage.products.filter((p) => p.status === 'active').length,
      totalOrders: mockStorage.orders.length,
      completedOrders: mockStorage.orders.filter((o) => o.status === 'Completed').length,
      pendingOrders: mockStorage.orders.filter((o) => o.status === 'Pending').length,
      totalRevenue: mockStorage.orders
        .filter((o) => o.status === 'Completed')
        .reduce((sum, o) => sum + o.totalAmount, 0),
      availableInventory: mockStorage.products.reduce((sum, p) => sum + p.stockCount, 0),
      soldInventory: mockStorage.products.reduce((sum, p) => sum + p.soldCount, 0),
      verificationStatus: 'verified',
    };
  },

  async getSellerProducts() {
    await delay(300);
    return mockStorage.products.filter((p) => p.sellerId === mockStorage.currentUser?.sellerId);
  },

  async createProduct(payload: NewProductPayload): Promise<BackendProduct> {
    await delay(500);
    const newProduct: BackendProduct = {
      id: 'prod-' + Date.now(),
      dbId: mockStorage.products.length + 1,
      titleEn: payload.titleEn,
      titleHi: payload.titleHi || payload.titleEn,
      description: payload.description || '',
      category: payload.category,
      locality: payload.locality,
      sellingPrice: payload.sellingPrice,
      mrp: payload.mrp,
      purchaseCost: payload.purchaseCost || payload.sellingPrice,
      minFloor: payload.minFloor || payload.sellingPrice,
      maxCeiling: payload.maxCeiling || payload.mrp,
      discountPercent: Math.round(((payload.mrp - payload.sellingPrice) / payload.mrp) * 100),
      imageUrl: payload.imageUrl || '/placeholder.jpg',
      backupImageUrl: payload.imageUrl || '/placeholder.jpg',
      unitMode: payload.unitMode,
      unitType: payload.unitType,
      unitQuantity: payload.unitQuantity,
      stockCount: payload.stockCount,
      soldCount: 0,
      inventoryAge: payload.inventoryAge || '1-6 months',
      conditionGrade: payload.conditionGrade || 'Good',
      isFood: payload.category === 'Food & Beverages',
      expiryDate: payload.expiryDate,
      fulfillmentTypes: payload.fulfillmentTypes || ['Self-Pickup'],
      sellerId: mockStorage.currentUser?.sellerId || 'seller-demo',
      sellerName: mockStorage.currentUser?.shopName || 'Demo Seller',
      sellerLocalityAddress: mockStorage.currentUser?.pickupAddress || 'Ranchi',
      sellerPhone: mockStorage.currentUser?.phone || '9999999999',
      sellerVerified: true,
      status: 'active',
      approved: true,
      listedAt: Date.now(),
    };

    mockStorage.products.push(newProduct);
    return newProduct;
  },

  async getAdminDashboard(): Promise<AdminDashboardMetrics> {
    await delay(400);
    return {
      totalUsers: 150,
      verifiedSellers: 8,
      pendingSellers: 2,
      totalProducts: mockStorage.products.length,
      activeListings: mockStorage.products.filter((p) => p.status === 'active').length,
      totalOrders: mockStorage.orders.length + 45,
      completedOrders: mockStorage.orders.filter((o) => o.status === 'Completed').length + 38,
      pendingOrders: mockStorage.orders.filter((o) => o.status === 'Pending').length + 5,
      cancelledOrders: 2,
      totalTransactionValue: 125000,
    };
  },

  async calculateSmartPrice(payload: any): Promise<AIPriceResponse> {
    await delay(600);
    const basePrice = payload.original_price;
    const discount = 15 + Math.random() * 20; // 15-35% discount
    const suggestedPrice = Math.round(basePrice * (1 - discount / 100));

    return {
      suggested_price: suggestedPrice,
      recommended_discount_percent: Math.round(discount),
      original_price: basePrice,
      min_price: payload.min_price || Math.round(basePrice * 0.6),
      max_ceiling: payload.max_ceiling || basePrice,
      profit_amount: suggestedPrice - (payload.purchase_cost || basePrice * 0.7),
      profit_margin_percent: Math.round(
        ((suggestedPrice - (payload.purchase_cost || basePrice * 0.7)) / suggestedPrice) * 100
      ),
      explanation_en: `Based on ${payload.stock_age} inventory age and ${payload.condition} condition, recommended price is ₹${suggestedPrice}`,
      explanation_hi: `${payload.stock_age} इन्वेंटरी आयु और ${payload.condition} स्थिति के आधार पर, अनुशंसित मूल्य ₹${suggestedPrice} है`,
      factors: {
        condition_factor: 0.9,
        age_factor: 0.85,
        demand_factor: 0.95,
      },
      engine_type: 'rule_based_demo',
    };
  },

  async getBuyerRecommendations(locality: string, category: string) {
    await delay(400);
    const filtered = mockStorage.products
      .filter(
        (p) =>
          (locality === 'All Ranchi' || p.locality === locality) &&
          (category === 'All Local Deals' || p.category === category)
      )
      .slice(0, 6);

    return {
      formula: 'M = 0.40C + 0.30L + 0.20Q + 0.10P',
      buyerLocality: locality,
      recommendations: filtered.map((product) => ({
        product,
        matchScore: 0.75 + Math.random() * 0.2,
        reason: 'High relevance based on category and location match',
      })),
    };
  },

  // Stub methods for other endpoints
  async listSellers() {
    await delay(300);
    return [];
  },
  async uploadImage(file: File) {
    await delay(500);
    return {
      ok: true,
      filename: file.name,
      url: '/placeholder.jpg',
      relativeUrl: '/placeholder.jpg',
    };
  },
  async getSellerReviews(sellerId: string) {
    await delay(300);
    return [];
  },
};
