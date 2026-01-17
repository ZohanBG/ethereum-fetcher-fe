import { createAuthenticationAdapter } from '@rainbow-me/rainbowkit';
import { SiweMessage } from 'siwe';
import { getAccount } from '@wagmi/core';
import { config } from '../wagmi';
import { getNonce, verifySignature, signOut } from './auth-api';
import { QueryClient } from '@tanstack/react-query';
import { QUERY_KEYS } from './config';

export const createSiweAdapter = (queryClient: QueryClient) => createAuthenticationAdapter({
  getNonce: async () => {
    const account = getAccount(config);
    if (!account.address) throw new Error('Wallet not connected');
    return await getNonce(account.address);
  },

  createMessage: ({ nonce, address, chainId }) => {
    return new SiweMessage({
      domain: window.location.host,
      address,
      statement: 'Sign in with Ethereum to Lime Eth Fetcher.',
      uri: window.location.origin,
      version: '1',
      chainId,
      nonce,
    }).prepareMessage();
  },

  getMessageBody: ({ message }) => message,

  verify: async ({ message, signature }) => {
    try {
      await verifySignature({ message, signature });
      await queryClient.invalidateQueries({ queryKey: QUERY_KEYS.AUTH_STATUS });
      return true;
    } catch (error) {
      console.error('SIWE Verify Failed:', error);
      return false;
    }
  },

  signOut: async () => {
    await signOut();
    await queryClient.invalidateQueries({ queryKey: QUERY_KEYS.AUTH_STATUS });
    await queryClient.removeQueries({ queryKey: QUERY_KEYS.MY_TRANSACTIONS });
  },
});