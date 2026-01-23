import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Card, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { RefreshCw, AlertCircle } from 'lucide-react';
import { QUERY_KEYS } from '@/lib/config';
import { getMyTransactions } from '@/lib/lime-api';
import { getAuthStatus } from '@/lib/auth-api';
import { TransactionGrid } from '@/components/TransactionGrid';
import { LoadingSkeleton } from '@/components/LoadingSkeleton';
import { ErrorAlert } from '@/components/ErrorAlert';
import { Pagination } from '@/components/Pagination';

export function MyHistoryTab() {
  const [page, setPage] = useState(1);

  const { data: authStatus } = useQuery({
    queryKey: QUERY_KEYS.AUTH_STATUS,
    queryFn: getAuthStatus,
  });

  const { data, isLoading, error, refetch } = useQuery({
    queryKey: QUERY_KEYS.MY_TRANSACTIONS(page),
    queryFn: () => getMyTransactions(page),
    enabled: authStatus?.authenticated === true,
  });

  const handleRefresh = async () => {
    await refetch();
  };

  const handlePageChange = (newPage: number) => {
    setPage(newPage);
  };

  return (
    <div className="space-y-4">
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>My Transaction History</CardTitle>
              <CardDescription>
                Your previously queried transactions (requires authentication)
              </CardDescription>
            </div>
            <Button
              variant="outline"
              size="sm"
              onClick={handleRefresh}
              disabled={isLoading || !authStatus?.authenticated}
            >
              <RefreshCw className={`size-4 mr-2 ${isLoading ? 'animate-spin' : ''}`} />
              Refresh
            </Button>
          </div>
        </CardHeader>
      </Card>

      {!authStatus?.authenticated && (
        <Alert>
          <AlertCircle className="size-4" />
          <AlertDescription>
            Please connect your wallet and sign in to view your history
          </AlertDescription>
        </Alert>
      )}

      {isLoading && <LoadingSkeleton />}
      {error && <ErrorAlert error={error} />}
      {data && data.data.length === 0 && (
        <Alert>
          <AlertDescription>No transaction history yet</AlertDescription>
        </Alert>
      )}
      {data && data.data.length > 0 && (
        <>
          <TransactionGrid transactions={data.data} />
          <Pagination
            pagination={data.pagination}
            onPageChange={handlePageChange}
            isLoading={isLoading}
          />
        </>
      )}
    </div>
  );
}
