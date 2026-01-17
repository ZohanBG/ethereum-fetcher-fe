import { useQuery } from '@tanstack/react-query';
import { Card, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { RefreshCw } from 'lucide-react';
import { QUERY_KEYS } from '@/lib/config';
import { getAllTransactions } from '@/lib/lime-api';
import { TransactionGrid } from '@/components/TransactionGrid';
import { LoadingSkeleton } from '@/components/LoadingSkeleton';

export function AllTransactionsTab() {
  const { data: allTransactions, isLoading, refetch } = useQuery({
    queryKey: QUERY_KEYS.ALL_TRANSACTIONS,
    queryFn: getAllTransactions,
  });

  const handleRefresh = async () => {
    await refetch();
  };

  return (
    <div className="space-y-4">
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>All Cached Transactions</CardTitle>
              <CardDescription>
                All transactions currently stored in the database
              </CardDescription>
            </div>
            <Button 
              variant="outline" 
              size="sm"
              onClick={handleRefresh}
              disabled={isLoading}
            >
              <RefreshCw className={`size-4 mr-2 ${isLoading ? 'animate-spin' : ''}`} />
              Refresh
            </Button>
          </div>
        </CardHeader>
      </Card>

      {isLoading && <LoadingSkeleton />}
      {allTransactions && allTransactions.length === 0 && (
        <Alert>
          <AlertDescription>No transactions in database yet</AlertDescription>
        </Alert>
      )}
      {allTransactions && allTransactions.length > 0 && (
        <TransactionGrid transactions={allTransactions} />
      )}
    </div>
  );
}