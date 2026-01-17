import { ConnectButton } from '@rainbow-me/rainbowkit';
import { useAccount } from 'wagmi';
import { getAuthStatus } from './lib/auth-api';
import { useQuery } from '@tanstack/react-query';
import { QUERY_KEYS } from './lib/config';

function App() {
  const { address, isConnected } = useAccount();
  
  const { data: authStatus, isLoading } = useQuery({
    queryKey: QUERY_KEYS.AUTH_STATUS,
    queryFn: getAuthStatus,
    enabled: isConnected,
  });

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-background text-foreground gap-6 p-4">
      <h1 className="text-3xl font-bold">Lime Eth Fetcher</h1>
      <ConnectButton />
      
      {isConnected && (
        <div className="mt-4 p-4 border rounded-lg min-w-[300px]">
          <p className="text-sm mb-2">
            <strong>Wallet:</strong> 
            <span className="ml-2 font-mono text-xs">{address}</span>
          </p>
          <p className="text-sm">
            <strong>Auth Status:</strong>{' '}
            {isLoading ? (
              <span className="text-muted-foreground">Loading...</span>
            ) : authStatus?.authenticated ? (
              <span className="text-green-500">Authenticated</span>
            ) : (
              <span className="text-yellow-500">Not Authenticated</span>
            )}
          </p>
        </div>
      )}
      
      <p className="text-sm text-muted-foreground mt-4 text-center">
        Connect your wallet and sign in with Ethereum
      </p>
    </div>
  );
}

export default App;