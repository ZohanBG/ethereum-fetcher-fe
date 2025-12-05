import React, { useMemo } from 'react';
import { RainbowKitAuthenticationProvider, type AuthenticationStatus } from '@rainbow-me/rainbowkit';
import { createSiweAdapter } from '../lib/siweAdapter';
import { getAuthStatus } from '../lib/auth-api';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { QUERY_KEYS } from '../lib/config';

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const queryClient = useQueryClient();
  
  const adapter = useMemo(() => createSiweAdapter(queryClient), [queryClient]);

  const { data: authData, isLoading } = useQuery({
    queryKey: QUERY_KEYS.AUTH_STATUS,
    queryFn: getAuthStatus,
    retry: false,
  });

  const status: AuthenticationStatus = isLoading
    ? 'loading'
    : authData?.authenticated
    ? 'authenticated'
    : 'unauthenticated';

  return (
    <RainbowKitAuthenticationProvider adapter={adapter} status={status}>
      {children}
    </RainbowKitAuthenticationProvider>
  );
}