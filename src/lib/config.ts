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
    LIME: {
      ETH: `${getApiBaseUrl()}/lime/eth`,
      RLP: (rlphex: string) => `${getApiBaseUrl()}/lime/eth/${rlphex}`,
      MY: `${getApiBaseUrl()}/lime/my`,
      ALL: `${getApiBaseUrl()}/lime/all`,
    },
  },
} as const;

export const QUERY_KEYS = {
  AUTH_STATUS: ['authStatus'] as const,
  TRANSACTIONS: (hashes?: string[]): readonly ['transactions', string[] | undefined] => ['transactions', hashes] as const,
  MY_TRANSACTIONS: (page: number): readonly ['myTransactions', number] => ['myTransactions', page] as const,
  ALL_TRANSACTIONS: (page: number): readonly ['allTransactions', number] => ['allTransactions', page] as const,
  RLP_TRANSACTIONS: (rlp?: string): readonly ['rlpTransactions', string | undefined] => ['rlpTransactions', rlp] as const,
};

export const PAGINATION_DEFAULTS = {
  PAGE: 1,
  LIMIT: 20,
} as const;

export const WALLET_CONNECT_PROJECT_ID = 
  import.meta.env.VITE_WALLET_CONNECT_PROJECT_ID || 'YOUR_PROJECT_ID';