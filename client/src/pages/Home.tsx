import { Header } from "@/components/Header";
import { StakingInterface } from "@/components/StakingInterface";

export default function Home() {
  return (
    <div className="min-h-screen relative overflow-hidden flex flex-col">
      {/* Animated glowing backgrounds */}
      <div className="bg-glow"></div>
      <div className="bg-glow-2"></div>
      
      <Header />
      
      <main className="flex-grow flex flex-col items-center justify-center pt-32 pb-16 px-4">
        
        {/* Hero Section */}
        <div className="text-center max-w-2xl mx-auto mb-12 z-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium mb-6">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
            </span>
            World Chain Mainnet Live
          </div>
          
          <h1 className="text-5xl md:text-7xl font-display font-extrabold text-transparent bg-clip-text bg-gradient-to-br from-white via-white to-white/40 mb-6 leading-tight">
            Stake & Earn on <br className="hidden md:block"/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-blue-400">World Chain</span>
          </h1>
          
          <p className="text-lg md:text-xl text-muted-foreground max-w-xl mx-auto">
            Provide liquidity to the network, secure the protocol, and earn market-leading yield in a frictionless environment.
          </p>
        </div>

        {/* Staking Card */}
        <StakingInterface />

        {/* Footer info */}
        <div className="mt-16 text-center z-10">
          <p className="text-sm text-muted-foreground/60 flex items-center justify-center gap-1">
            Contract: <span className="font-mono text-xs text-muted-foreground bg-white/5 px-2 py-1 rounded">0x0000...0000</span>
          </p>
        </div>
      </main>
    </div>
  );
}
