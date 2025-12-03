import { useState } from 'react'
import { Button } from "@/components/ui/button"

function App() {
  const [count, setCount] = useState(0)

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-background text-foreground space-y-6">
      <h1 className="text-4xl font-extrabold tracking-tight lg:text-5xl">
        Lime Fetcher Fe
      </h1>
      
      <div className="p-6 border rounded-xl shadow-sm bg-card text-card-foreground text-center space-y-4 w-full max-w-sm">
        <div className="flex justify-center">
          <Button onClick={() => setCount((count) => count + 1)}>
            count is {count}
          </Button>
        </div>
      </div>
    </div>
  )
}

export default App