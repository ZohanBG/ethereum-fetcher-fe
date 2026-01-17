import { TransactionCard } from '@/components/TransactionCard';
import type { Transaction } from '@/lib/lime-api';

interface TransactionGridProps {
  transactions: Transaction[];
}

export function TransactionGrid({ transactions }: TransactionGridProps) {
  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
      {transactions.map((tx) => (
        <TransactionCard key={tx.transactionHash} transaction={tx} />
      ))}
    </div>
  );
}