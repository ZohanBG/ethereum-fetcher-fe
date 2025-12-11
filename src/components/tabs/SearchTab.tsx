import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Search, AlertCircle } from 'lucide-react';
import { QUERY_KEYS } from '@/lib/config';
import { getTransactionsByHashes } from '@/lib/lime-api';
import { TransactionGrid } from '@/components/TransactionGrid';
import { LoadingSkeleton } from '@/components/LoadingSkeleton';
import { ErrorAlert } from '@/components/ErrorAlert';

export function SearchTab() {
  const [searchInput, setSearchInput] = useState('');
  const [searchHashes, setSearchHashes] = useState<string[]>([]);

  const { data: searchResults, isLoading, error } = useQuery({
    queryKey: QUERY_KEYS.TRANSACTIONS(searchHashes),
    queryFn: () => getTransactionsByHashes(searchHashes),
    enabled: searchHashes.length > 0,
  });

  const handleSearch = () => {
    const hashes = searchInput
      .split(',')
      .map(h => h.trim())
      .filter(h => h.length > 0);
    setSearchHashes(hashes);
  };

  return (
    <div className="space-y-4">
      <Card>
        <CardHeader>
          <CardTitle>Search by Transaction Hash</CardTitle>
          <CardDescription>
            Enter one or multiple transaction hashes (comma-separated)
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex gap-2">
            <Input
              placeholder="0x123abc..., 0x456def..."
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
            />
            <Button onClick={handleSearch} disabled={!searchInput.trim()}>
              <Search className="size-4 mr-2" />
              Search
            </Button>
          </div>
        </CardContent>
      </Card>

      {isLoading && <LoadingSkeleton />}
      {error && <ErrorAlert error={error} />}
      {searchResults && searchResults.length === 0 && (
        <Alert>
          <AlertCircle className="size-4" />
          <AlertDescription>No transactions found</AlertDescription>
        </Alert>
      )}
      {searchResults && searchResults.length > 0 && (
        <TransactionGrid transactions={searchResults} />
      )}
    </div>
  );
}