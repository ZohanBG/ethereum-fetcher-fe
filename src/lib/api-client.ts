import { API_CONFIG } from './config';

let isRefreshing = false;
let refreshPromise: Promise<Response> | null = null;

export async function apiFetch(endpoint: string, options: RequestInit = {}) {
  let response = await fetch(endpoint, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...options.headers,
    },
    credentials: 'include',
  });

  if (response.status === 401) {
    if (!isRefreshing) {
      isRefreshing = true;
      
      refreshPromise = fetch(API_CONFIG.ENDPOINTS.AUTH.REFRESH, {
        method: 'POST',
        credentials: 'include',
      })
        .then(async (refreshResponse) => {
          if (!refreshResponse.ok) {
            throw new Error('Refresh failed');
          }
          return refreshResponse;
        })
        .finally(() => {
          isRefreshing = false;
          refreshPromise = null;
        });
    }

    try {
      await refreshPromise;
      
      response = await fetch(endpoint, {
        ...options,
        headers: {
          'Content-Type': 'application/json',
          ...options.headers,
        },
        credentials: 'include',
      });
    } catch (error) {
      console.error('Token refresh failed:', error);
    }
  }

  return response;
}