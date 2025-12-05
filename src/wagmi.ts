import { getDefaultConfig } from '@rainbow-me/rainbowkit';
import { sepolia } from 'wagmi/chains';
import { WALLET_CONNECT_PROJECT_ID } from './lib/config';

export const config = getDefaultConfig({
  appName: 'Lime Eth Fetcher',
  projectId: WALLET_CONNECT_PROJECT_ID,
  chains: [sepolia],
  ssr: false,
});