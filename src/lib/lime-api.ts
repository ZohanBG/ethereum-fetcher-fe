import { apiFetch } from './api-client';
import { API_CONFIG, PAGINATION_DEFAULTS } from './config';

export interface Transaction {
  transactionHash: string;
  transactionStatus: number;
  blockHash: string;
  blockNumber: number;
  from: string;
  to: string | null;
  contractAddress: string | null;
  logsCount: number;
  input: string;
  value: string;
}

export interface PaginationInfo {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
  hasNext: boolean;
  hasPrev: boolean;
}

export interface PaginatedResponse<T> {
  data: T[];
  pagination: PaginationInfo;
}

export const getTransactionsByHashes = async (hashes: string[]): Promise<Transaction[]> => {
  const params = new URLSearchParams();
  hashes.forEach(hash => params.append('transactionHashes', hash));

  const res = await apiFetch(`${API_CONFIG.ENDPOINTS.LIME.ETH}?${params.toString()}`);
  if (!res.ok) {
    throw new Error(`Failed to fetch transactions: ${res.status}`);
  }
  const data = await res.json();
  return data.transactions;
};

export const getTransactionsByRlp = async (rlphex: string): Promise<Transaction[]> => {
  const res = await apiFetch(API_CONFIG.ENDPOINTS.LIME.RLP(rlphex));
  if (!res.ok) {
    throw new Error(`Failed to fetch RLP transactions: ${res.status}`);
  }
  const data = await res.json();
  return data.transactions;
};

export const getMyTransactions = async (
  page: number = PAGINATION_DEFAULTS.PAGE,
  limit: number = PAGINATION_DEFAULTS.LIMIT
): Promise<PaginatedResponse<Transaction>> => {
  const params = new URLSearchParams({
    page: page.toString(),
    limit: limit.toString(),
  });

  const res = await apiFetch(`${API_CONFIG.ENDPOINTS.LIME.MY}?${params.toString()}`);
  if (!res.ok) {
    throw new Error(`Failed to fetch my transactions: ${res.status}`);
  }
  return res.json();
};

export const getAllTransactions = async (
  page: number = PAGINATION_DEFAULTS.PAGE,
  limit: number = PAGINATION_DEFAULTS.LIMIT
): Promise<PaginatedResponse<Transaction>> => {
  const params = new URLSearchParams({
    page: page.toString(),
    limit: limit.toString(),
  });

  const res = await apiFetch(`${API_CONFIG.ENDPOINTS.LIME.ALL}?${params.toString()}`);
  if (!res.ok) {
    throw new Error(`Failed to fetch all transactions: ${res.status}`);
  }
  return res.json();
};
