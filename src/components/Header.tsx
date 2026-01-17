import { ConnectButton } from '@rainbow-me/rainbowkit';
import { useAccount } from 'wagmi';
import { useQuery } from '@tanstack/react-query';
import { Badge } from '@/components/ui/badge';
import { ShieldCheck, ShieldAlert } from 'lucide-react';
import { QUERY_KEYS } from '@/lib/config';
import { getAuthStatus } from '@/lib/auth-api';

export function Header() {
  const { isConnected } = useAccount();

  const { data: authStatus } = useQuery({
    queryKey: QUERY_KEYS.AUTH_STATUS,
    queryFn: getAuthStatus,
    enabled: isConnected,
  });

  return (
    <header className="border-b">
      <div className="container mx-auto px-4 py-4 flex items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold">Lime Eth Fetcher</h1>
          <p className="text-sm text-muted-foreground">Ethereum Transaction Explorer</p>
        </div>
        
        <div className="flex items-center gap-3">
          {isConnected && (
            <Badge 
              variant={authStatus?.authenticated ? 'default' : 'outline'}
              className="hidden sm:inline-flex"
            >
              {authStatus?.authenticated ? (
                <>
                  <ShieldCheck className="size-3 mr-1" />
                  Authenticated
                </>
              ) : (
                <>
                  <ShieldAlert className="size-3 mr-1" />
                  Sign In Required
                </>
              )}
            </Badge>
          )}
          
          <ConnectButton />
        </div>
      </div>
    </header>
  );
}