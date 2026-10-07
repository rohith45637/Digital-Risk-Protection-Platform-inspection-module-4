export const BACKEND_CONFIG = {
  api: import.meta.env.VITE_API_URL || 'http://localhost:8000',
  demoBrandId: 'SECUREBANK',
  demoBrandIdNumeric: '1',
} as const

export type BackendConfig = typeof BACKEND_CONFIG
