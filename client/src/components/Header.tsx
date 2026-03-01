import { useEffect } from "react";
import { useAccount } from "wagmi";
import { useRegisterWallet } from "@/hooks/use-users";
import { Droplets } from "lucide-react";

export function Header() {
  const { address, isConnected } = useAccount();
  const { mutate: registerWallet } = useRegisterWallet();

  // Sync wallet with backend when connected
  useEffect(() => {
    if (isConnected && address) {
      registerWallet(address);
    }
  }, [isConnected, address, registerWallet]);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 border-b border-white/5 bg-background/40 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-blue-600 flex items-center justify-center shadow-lg shadow-primary/20">
            <Droplets className="text-white w-6 h-6" />
          </div>
          <span className="font-display font-bold text-xl tracking-tight text-white">
            Aqua<span className="text-primary">Stake</span>
          </span>
        </div>
        
        <div className="flex items-center gap-4">
          {/* Web3Modal provides a ready-to-use connect button */}
          <w3m-button balance="show" />
        </div>
      </div>
    </header>
  );
}
