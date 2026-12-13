// API Wrapper - Automatically uses mock backend in demo mode
import { backendApi } from './backendApi';
import { mockBackend } from './mockBackend';

// Detect if we should use mock mode
const USE_MOCK = !import.meta.env?.VITE_API_BASE_URL && import.meta.env?.MODE === 'production';

console.log('[API Wrapper] Mode:', USE_MOCK ? 'DEMO (Mock Backend)' : 'Real Backend');
console.log('[API Wrapper] API Base URL:', import.meta.env?.VITE_API_BASE_URL || 'Not set');

// Create API proxy that routes to mock or real backend
export const api = new Proxy(backendApi, {
  get(target, prop: string) {
    if (USE_MOCK && prop in mockBackend) {
      // Return mock implementation
      return (mockBackend as any)[prop];
    }
    // Return real implementation
    return (target as any)[prop];
  },
});

// Re-export everything from backendApi for convenience
export * from './backendApi';
