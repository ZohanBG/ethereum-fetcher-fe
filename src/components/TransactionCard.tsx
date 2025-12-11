import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { ExternalLink, Copy, Check } from 'lucide-react';
import { useState } from 'react';
import type { Transaction } from '@/lib/lime-api';

interface TransactionCardProps {
  transaction: Transaction;
}

export function TransactionCard({ transaction }: TransactionCardProps) {
  const [copied, setCopied] = useState(false);

  const truncate = (str: string, len = 10) => 
    `${str.slice(0, len)}...${str.slice(-8)}`;

  const weiToEth = (wei: string) => {
    try {
      return (BigInt(wei) / BigInt(10 ** 18)).toString();
    } catch {
      return '0';
    }
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(transaction.transactionHash);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy:', err);
    }
  };

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center gap-2">
          <CardTitle className="text-sm font-mono truncate min-w-0 flex-1">
            <span className="hidden sm:inline">
              {truncate(transaction.transactionHash, 16)}
            </span>
            <span className="sm:hidden">
              {truncate(transaction.transactionHash, 10)}
            </span>
          </CardTitle>
          <Button
            variant="ghost"
            size="icon-sm"
            onClick={handleCopy}
            className="shrink-0"
            title="Copy transaction hash"
          >
            {copied ? (
              <Check className="size-3 text-green-500" />
            ) : (
              <Copy className="size-3" />
            )}
          </Button>
        </div>
      </CardHeader>
      <CardContent className="space-y-2 text-sm">
        <div className="grid grid-cols-2 gap-2">
          <div>
            <p className="text-muted-foreground">Block</p>
            <p className="font-mono">{transaction.blockNumber}</p>
          </div>
          <div>
            <p className="text-muted-foreground">Value</p>
            <p className="font-mono">{weiToEth(transaction.value)} ETH</p>
          </div>
        </div>
        
        <div>
          <p className="text-muted-foreground">From</p>
          <p className="font-mono text-xs break-all">{transaction.from}</p>
        </div>
        
        <div>
          <p className="text-muted-foreground">To</p>
          <p className="font-mono text-xs break-all">
            {transaction.to || transaction.contractAddress || 'Contract Creation'}
          </p>
        </div>

        {transaction.logsCount > 0 && (
          <Badge variant="outline">{transaction.logsCount} Events</Badge>
        )}

        <a
          href={`https://sepolia.etherscan.io/tx/${transaction.transactionHash}`}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 text-xs text-primary hover:underline"
        >
          View on Etherscan
          <ExternalLink className="size-3" />
        </a>
      </CardContent>
    </Card>
  );
}