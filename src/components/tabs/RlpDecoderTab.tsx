import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Package, AlertCircle } from 'lucide-react';
import { QUERY_KEYS } from '@/lib/config';
import { getTransactionsByRlp } from '@/lib/lime-api';
import { TransactionGrid } from '@/components/TransactionGrid';
import { LoadingSkeleton } from '@/components/LoadingSkeleton';
import { ErrorAlert } from '@/components/ErrorAlert';

export function RlpDecoderTab() {
  const [rlpInput, setRlpInput] = useState('');
  const [rlpToDecode, setRlpToDecode] = useState('');

  const { data: rlpResults, isLoading, error } = useQuery({
    queryKey: QUERY_KEYS.RLP_TRANSACTIONS(rlpToDecode),
    queryFn: () => getTransactionsByRlp(rlpToDecode),
    enabled: rlpToDecode.length > 0,
  });

  const handleRlpDecode = () => {
    setRlpToDecode(rlpInput);
  };

  return (
    <div className="space-y-4">
      <Card>
        <CardHeader>
          <CardTitle>RLP Decoder</CardTitle>
          <CardDescription>
            Decode RLP-encoded transaction hashes
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex gap-2">
            <Input
              placeholder="0xf8d8..."
              value={rlpInput}
              onChange={(e) => setRlpInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleRlpDecode()}
            />
            <Button onClick={handleRlpDecode} disabled={!rlpInput.trim()}>
              <Package className="size-4 mr-2" />
              Decode
            </Button>
          </div>
        </CardContent>
      </Card>

      {isLoading && <LoadingSkeleton />}
      {error && <ErrorAlert error={error} />}
      {rlpResults && rlpResults.length === 0 && (
        <Alert>
          <AlertCircle className="size-4" />
          <AlertDescription>No transactions found in RLP data</AlertDescription>
        </Alert>
      )}
      {rlpResults && rlpResults.length > 0 && (
        <TransactionGrid transactions={rlpResults} />
      )}
    </div>
  );
}