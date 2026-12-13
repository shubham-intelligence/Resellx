// API Configuration and Health Check Utilities

export function getApiBaseUrl(): string {
  const envUrl = import.meta.env?.VITE_API_BASE_URL;
  if (envUrl) {
    return envUrl.replace(/\/$/, ''); // Remove trailing slash
  }
  return '/api'; // Default for local development with Vite proxy
}

export function isBackendConfigured(): boolean {
  return Boolean(import.meta.env?.VITE_API_BASE_URL);
}

export function getBackendInstructions(): string {
  if (import.meta.env.DEV) {
    return 'Make sure the backend is running on http://localhost:8000';
  }
  return 'Backend not deployed. See DEPLOYMENT.md for instructions.';
}

export async function checkBackendHealth(): Promise<{ available: boolean; message: string }> {
  try {
    const baseUrl = getApiBaseUrl();
    const response = await fetch(`${baseUrl}/health`, {
      method: 'GET',
      headers: { 'Content-Type': 'application/json' },
    });

    if (response.ok) {
      return { available: true, message: 'Backend is accessible' };
    }

    return {
      available: false,
      message: `Backend responded with status ${response.status}`,
    };
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Unknown error';
    return {
      available: false,
      message: `Cannot reach backend: ${message}`,
    };
  }
}
