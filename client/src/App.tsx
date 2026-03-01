import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";
import Home from "@/pages/Home";

// Web3 Imports
import { createWeb3Modal } from '@web3modal/wagmi/react'
import { WagmiProvider } from 'wagmi'
import { config, projectId, worldChain } from './lib/wagmi'

// Initialize Web3Modal
createWeb3Modal({
  wagmiConfig: config,
  projectId,
  defaultChain: worldChain,
  themeMode: 'dark',
  themeVariables: {
    '--w3m-accent': 'hsl(180, 100%, 45%)', // Match our Aqua primary color
    '--w3m-border-radius-master': '1px',
    '--w3m-font-family': 'Outfit, sans-serif',
  }
})

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <WagmiProvider config={config}>
      <QueryClientProvider client={queryClient}>
        <TooltipProvider>
          <Toaster />
          <Router />
        </TooltipProvider>
      </QueryClientProvider>
    </WagmiProvider>
  );
}

export default App;
