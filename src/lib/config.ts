const getApiBaseUrl = () => {
  return import.meta.env.PROD ? import.meta.env.VITE_API_BASE_URL : '';
};

export const API_CONFIG = {
  BASE_URL: getApiBaseUrl(),
  ENDPOINTS: {
    AUTH: {
      NONCE: (address: string) => `${getApiBaseUrl()}/auth/nonce/${address}`,
      LOGIN: `${getApiBaseUrl()}/auth/login`,
      STATUS: `${getApiBaseUrl()}/auth/status`,
      LOGOUT: `${getApiBaseUrl()}/auth/logout`,
      REFRESH: `${getApiBaseUrl()}/auth/refresh`,
    },
  },
} as const;

export const QUERY_KEYS = {
  AUTH_STATUS: ['authStatus'] as const,
} as const;

export const WALLET_CONNECT_PROJECT_ID = 
  import.meta.env.VITE_WALLET_CONNECT_PROJECT_ID || 'YOUR_PROJECT_ID';