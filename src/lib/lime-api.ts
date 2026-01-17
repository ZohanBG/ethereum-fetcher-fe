import { apiFetch } from './api-client';
import { API_CONFIG } from './config';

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

export const getMyTransactions = async (): Promise<Transaction[]> => {
  const res = await apiFetch(API_CONFIG.ENDPOINTS.LIME.MY);
  if (!res.ok) {
    throw new Error(`Failed to fetch my transactions: ${res.status}`);
  }
  const data = await res.json();
  return data.transactions;
};

export const getAllTransactions = async (): Promise<Transaction[]> => {
  const res = await apiFetch(API_CONFIG.ENDPOINTS.LIME.ALL);
  if (!res.ok) {
    throw new Error(`Failed to fetch all transactions: ${res.status}`);
  }
  const data = await res.json();
  return data.transactions;
};