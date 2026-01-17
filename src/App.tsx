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
            <TabsTrigger value="search">
              <Search className="size-4 mr-2" />
              Search
            </TabsTrigger>
            <TabsTrigger value="my">
              <History className="size-4 mr-2" />
              My History
            </TabsTrigger>
            <TabsTrigger value="all">
              <Database className="size-4 mr-2" />
              All Transactions
            </TabsTrigger>
            <TabsTrigger value="rlp">
              <Package className="size-4 mr-2" />
              RLP Decoder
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