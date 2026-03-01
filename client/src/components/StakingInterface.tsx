import { useState } from "react";
import { useAccount } from "wagmi";
import { useStakingData, useStakingActions } from "@/hooks/use-staking";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { Activity, Coins, ArrowRightLeft, ShieldCheck } from "lucide-react";

export function StakingInterface() {
  const { isConnected } = useAccount();
  const { tokenBalance, stakedBalance, earnedRewards, apr, refetchAll } = useStakingData();
  const { stake, unstake, claim, isWriting } = useStakingActions();
  const { toast } = useToast();

  const [stakeAmount, setStakeAmount] = useState("");
  const [unstakeAmount, setUnstakeAmount] = useState("");
  const [activeTab, setActiveTab] = useState("stake");

  const handleMaxStake = () => setStakeAmount(tokenBalance);
  const handleMaxUnstake = () => setUnstakeAmount(stakedBalance);

  const onStake = async () => {
    if (!stakeAmount || Number(stakeAmount) <= 0) return;
    try {
      // In a real app, this waits for user wallet confirmation
      const tx = await stake(stakeAmount);
      toast({
        title: "Transaction Submitted",
        description: "Your stake transaction is processing.",
      });
      // Await receipt and refetch in real implementation
      setStakeAmount("");
    } catch (error: any) {
      toast({
        title: "Transaction Failed",
        description: error.message || "Something went wrong.",
        variant: "destructive",
      });
    }
  };

  const onUnstake = async () => {
    if (!unstakeAmount || Number(unstakeAmount) <= 0) return;
    try {
      const tx = await unstake(unstakeAmount);
      toast({
        title: "Transaction Submitted",
        description: "Your unstake transaction is processing.",
      });
      setUnstakeAmount("");
    } catch (error: any) {
      toast({
        title: "Transaction Failed",
        description: error.message || "Something went wrong.",
        variant: "destructive",
      });
    }
  };

  const onClaim = async () => {
    if (Number(earnedRewards) <= 0) return;
    try {
      const tx = await claim();
      toast({
        title: "Rewards Claimed",
        description: "Your claim transaction is processing.",
      });
    } catch (error: any) {
      toast({
        title: "Transaction Failed",
        description: error.message || "Something went wrong.",
        variant: "destructive",
      });
    }
  };

  return (
    <div className="w-full max-w-md mx-auto relative group z-10">
      {/* Glow effect behind the card */}
      <div className="absolute -inset-1 bg-gradient-to-r from-primary/30 to-blue-600/30 rounded-[2rem] blur-xl opacity-50 group-hover:opacity-100 transition duration-1000 group-hover:duration-200"></div>
      
      <div className="glass-card rounded-[2rem] p-6 sm:p-8">
        
        {/* Global Stats Header */}
        <div className="grid grid-cols-2 gap-4 mb-8">
          <div className="bg-white/5 rounded-2xl p-4 border border-white/10">
            <div className="flex items-center gap-2 text-muted-foreground mb-1">
              <Activity className="w-4 h-4 text-primary" />
              <span className="text-sm font-medium">Market APR</span>
            </div>
            <div className="text-2xl font-display font-bold text-white">{apr}%</div>
          </div>
          <div className="bg-white/5 rounded-2xl p-4 border border-white/10">
            <div className="flex items-center gap-2 text-muted-foreground mb-1">
              <ShieldCheck className="w-4 h-4 text-primary" />
              <span className="text-sm font-medium">Total Staked</span>
            </div>
            <div className="text-2xl font-display font-bold text-white">{stakedBalance}</div>
          </div>
        </div>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-2 bg-black/40 p-1 rounded-xl mb-6 border border-white/5">
            <TabsTrigger 
              value="stake" 
              className="rounded-lg data-[state=active]:bg-primary data-[state=active]:text-primary-foreground font-semibold py-2 transition-all"
            >
              Stake
            </TabsTrigger>
            <TabsTrigger 
              value="unstake"
              className="rounded-lg data-[state=active]:bg-white/10 data-[state=active]:text-white font-semibold py-2 transition-all"
            >
              Unstake
            </TabsTrigger>
          </TabsList>

          <TabsContent value="stake" className="space-y-6 mt-0">
            <div className="space-y-2">
              <div className="flex justify-between items-center px-1">
                <Label className="text-muted-foreground text-sm font-medium">Amount to stake</Label>
                <span className="text-xs text-muted-foreground font-medium">
                  Balance: <span className="text-white">{tokenBalance} AQUA</span>
                </span>
              </div>
              <div className="relative">
                <Input 
                  type="number" 
                  placeholder="0.0" 
                  value={stakeAmount}
                  onChange={(e) => setStakeAmount(e.target.value)}
                  className="bg-black/20 border-white/10 text-xl font-display py-6 pl-4 pr-24 rounded-xl focus-visible:ring-primary/50"
                />
                <Button 
                  size="sm" 
                  variant="ghost" 
                  onClick={handleMaxStake}
                  className="absolute right-2 top-1/2 -translate-y-1/2 text-primary hover:text-primary hover:bg-primary/10 font-bold"
                >
                  MAX
                </Button>
              </div>
            </div>
            
            <Button 
              className="w-full py-6 text-lg font-bold rounded-xl bg-gradient-to-r from-primary to-blue-500 hover:from-primary/90 hover:to-blue-500/90 text-primary-foreground shadow-lg shadow-primary/25 border-none"
              onClick={onStake}
              disabled={!isConnected || isWriting || !stakeAmount || Number(stakeAmount) <= 0}
            >
              {!isConnected ? "Connect Wallet" : isWriting ? "Processing..." : "Stake Tokens"}
            </Button>
          </TabsContent>

          <TabsContent value="unstake" className="space-y-6 mt-0">
            <div className="space-y-2">
              <div className="flex justify-between items-center px-1">
                <Label className="text-muted-foreground text-sm font-medium">Amount to unstake</Label>
                <span className="text-xs text-muted-foreground font-medium">
                  Staked: <span className="text-white">{stakedBalance} AQUA</span>
                </span>
              </div>
              <div className="relative">
                <Input 
                  type="number" 
                  placeholder="0.0" 
                  value={unstakeAmount}
                  onChange={(e) => setUnstakeAmount(e.target.value)}
                  className="bg-black/20 border-white/10 text-xl font-display py-6 pl-4 pr-24 rounded-xl focus-visible:ring-white/20"
                />
                <Button 
                  size="sm" 
                  variant="ghost" 
                  onClick={handleMaxUnstake}
                  className="absolute right-2 top-1/2 -translate-y-1/2 text-white hover:text-white hover:bg-white/10 font-bold"
                >
                  MAX
                </Button>
              </div>
            </div>
            
            <Button 
              variant="outline"
              className="w-full py-6 text-lg font-bold rounded-xl border-white/10 bg-white/5 hover:bg-white/10 text-white"
              onClick={onUnstake}
              disabled={!isConnected || isWriting || !unstakeAmount || Number(unstakeAmount) <= 0}
            >
              {!isConnected ? "Connect Wallet" : isWriting ? "Processing..." : "Unstake Tokens"}
            </Button>
          </TabsContent>
        </Tabs>

        {/* Separator */}
        <div className="h-px w-full bg-gradient-to-r from-transparent via-white/10 to-transparent my-8"></div>

        {/* Rewards Section */}
        <div className="bg-black/20 rounded-xl p-5 border border-white/5 flex items-center justify-between">
          <div>
            <p className="text-sm text-muted-foreground font-medium mb-1">Earned Rewards</p>
            <div className="flex items-center gap-2 text-xl font-display font-bold text-primary">
              <Coins className="w-5 h-5" />
              {earnedRewards}
            </div>
          </div>
          <Button 
            onClick={onClaim}
            disabled={!isConnected || isWriting || Number(earnedRewards) <= 0}
            className="bg-white/10 hover:bg-white/20 text-white border-0"
          >
            Claim
          </Button>
        </div>

      </div>
    </div>
  );
}
