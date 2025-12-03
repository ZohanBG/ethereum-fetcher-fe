import { ConnectButton } from '@rainbow-me/rainbowkit';

function App() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-background text-foreground gap-6">
      <h1 className="text-3xl font-bold">Lime Eth Fetcher</h1>
      <ConnectButton />
    </div>
  );
}

export default App;