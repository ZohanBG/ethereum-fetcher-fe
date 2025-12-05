import { apiFetch } from './api-client';
import { API_CONFIG } from './config';

export const getNonce = async (address: string): Promise<string> => {
  const res = await fetch(API_CONFIG.ENDPOINTS.AUTH.NONCE(address));
  if (!res.ok) {
    throw new Error(`Failed to get nonce: ${res.status}`);
  }
  const data = await res.json();
  return data.nonce;
};

export const verifySignature = async (data: { message: string; signature: string }) => {
  const res = await apiFetch(API_CONFIG.ENDPOINTS.AUTH.LOGIN, {
    method: 'POST',
    body: JSON.stringify(data),
  });
  if (!res.ok) {
    const errorText = await res.text();
    throw new Error(`Verification failed: ${errorText}`);
  }
  return res.json();
};

export const getAuthStatus = async () => {
  try {
    const res = await apiFetch(API_CONFIG.ENDPOINTS.AUTH.STATUS);
    if (!res.ok) return { authenticated: false };
    return await res.json();
  } catch (error) {
    console.error('Failed to get auth status:', error);
    return { authenticated: false };
  }
};

export const signOut = async (): Promise<void> => {
  try {
    const res = await apiFetch(API_CONFIG.ENDPOINTS.AUTH.LOGOUT, { method: 'POST' });
    if (!res.ok) {
      console.error('Logout failed:', res.status);
    }
  } catch (error) {
    console.error('Logout error:', error);
  }
};