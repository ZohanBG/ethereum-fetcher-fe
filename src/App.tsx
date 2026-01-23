import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Search, Package, History, Database } from 'lucide-react';
import { Header } from '@/components/Header';
import { SearchTab } from '@/components/tabs/SearchTab';
import { MyHistoryTab } from '@/components/tabs/MyHistoryTab';
import { AllTransactionsTab } from '@/components/tabs/AllTransactionsTab';
import { RlpDecoderTab } from '@/components/tabs/RlpDecoderTab';

function App() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="container mx-auto px-4 py-8">
        <Tabs defaultValue="search" className="space-y-6">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="search" className="flex items-center gap-1 sm:gap-2 px-2 sm:px-3">
              <Search className="size-4 shrink-0" />
              <span className="hidden sm:inline">Search</span>
            </TabsTrigger>
            <TabsTrigger value="my" className="flex items-center gap-1 sm:gap-2 px-2 sm:px-3">
              <History className="size-4 shrink-0" />
              <span className="hidden sm:inline">My History</span>
            </TabsTrigger>
            <TabsTrigger value="all" className="flex items-center gap-1 sm:gap-2 px-2 sm:px-3">
              <Database className="size-4 shrink-0" />
              <span className="hidden sm:inline">All Transactions</span>
            </TabsTrigger>
            <TabsTrigger value="rlp" className="flex items-center gap-1 sm:gap-2 px-2 sm:px-3">
              <Package className="size-4 shrink-0" />
              <span className="hidden sm:inline">RLP Decoder</span>
            </TabsTrigger>
          </TabsList>

          <TabsContent value="search">
            <SearchTab />
          </TabsContent>

          <TabsContent value="my">
            <MyHistoryTab />
          </TabsContent>

          <TabsContent value="all">
            <AllTransactionsTab />
          </TabsContent>

          <TabsContent value="rlp">
            <RlpDecoderTab />
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
}

export default App;