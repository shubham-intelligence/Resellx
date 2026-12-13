// Mock API for demo/testing when backend is not available
import type { UserSession, BackendProduct, CartState, BackendOrder } from './backendApi';

const MOCK_DELAY = 500; // ms

function delay(ms: number) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

export const mockApi = {
  async login(identifier: string, password: string): Promise<{ access_token: string; session: UserSession }> {
    await delay(MOCK_DELAY);
    
    // Demo credentials
    const demoAccounts: Record<string, UserSession> = {
      '7700821921': {
        id: 1,
        user_code: 'BYR-001',
        role: 'buyer',
        identifier: '7700821921',
        name: 'Demo Buyer',
        full_name: 'Demo Buyer',
        email: 'buyer@demo.com',
        phone: '7700821921',
        locality: 'Lalpur',
        pickupAddress: 'Lalpur, Ranchi',
        is_active: true,
        loggedInAt: Date.now(),
      },
      'buyer.demo@resellx.in': {
        id: 1,
        user_code: 'BYR-001',
        role: 'buyer',
        identifier: 'buyer.demo@resellx.in',
        name: 'Demo Buyer',
        full_name: 'Demo Buyer',
        email: 'buyer.demo@resellx.in',
        phone: '7700821921',
        locality: 'Lalpur',
        pickupAddress: 'Lalpur, Ranchi',
        is_active: true,
        loggedInAt: Date.now(),
      },
    };

    const session = demoAccounts[identifier];
    if (!session) {
      throw new Error('Invalid credentials. Try: 7700821921 or buyer.demo@resellx.in');
    }

    return {
      access_token: 'mock_token_' + Date.now(),
      session,
    };
  },

  async getProducts(): Promise<BackendProduct[]> {
    await delay(MOCK_DELAY);
    return [
      {
        id: 'mock-prod-1',
        dbId: 1,
        titleEn: 'Sample Product (Demo Mode)',
        titleHi: 'नमूना उत्पाद',
        description: 'This is a demo product. Connect to backend for real data.',
        category: 'Electronics',
        locality: 'Ranchi',
        sellingPrice: 500,
        mrp: 1000,
        purchaseCost: 400,
        minFloor: 400,
        maxCeiling: 1000,
        discountPercent: 50,
        imageUrl: '/placeholder.jpg',
        backupImageUrl: '/placeholder.jpg',
        unitMode: 'piece',
        unitType: 'piece',
        unitQuantity: 1,
        stockCount: 10,
        soldCount: 0,
        inventoryAge: '1-6 months',
        conditionGrade: 'Good',
        isFood: false,
        fulfillmentTypes: ['Self-Pickup'],
        sellerId: 'seller-1',
        sellerName: 'Demo Seller',
        sellerLocalityAddress: 'Ranchi',
        sellerPhone: '9876543210',
        sellerVerified: true,
        status: 'active',
        approved: true,
        listedAt: Date.now(),
      },
    ];
  },

  async getCart(): Promise<CartState> {
    await delay(MOCK_DELAY);
    return {
      items: [],
      subtotal: 0,
      totalItems: 0,
    };
  },

  async getOrders(): Promise<BackendOrder[]> {
    await delay(MOCK_DELAY);
    return [];
  },
};
