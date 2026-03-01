import { useAccount, useReadContract, useWriteContract, useWaitForTransactionReceipt, useBalance } from 'wagmi';
import { formatUnits, parseUnits } from 'viem';
import { worldChain } from '@/lib/wagmi';

// ==========================================
// PLACEHOLDER CONTRACT DATA
// Replace these with your actual World Chain contract address and ABIs
// ==========================================
export const STAKING_CONTRACT_ADDRESS = "0x0000000000000000000000000000000000000000" as const;
export const TOKEN_CONTRACT_ADDRESS = "0x0000000000000000000000000000000000000000" as const;

// Minimal Standard ERC20 ABI
export const ERC20_ABI = [
  { name: 'balanceOf', type: 'function', stateMutability: 'view', inputs: [{ name: 'account', type: 'address' }], outputs: [{ type: 'uint256' }] },
  { name: 'allowance', type: 'function', stateMutability: 'view', inputs: [{ name: 'owner', type: 'address' }, { name: 'spender', type: 'address' }], outputs: [{ type: 'uint256' }] },
  { name: 'approve', type: 'function', stateMutability: 'nonpayable', inputs: [{ name: 'spender', type: 'address' }, { name: 'amount', type: 'uint256' }], outputs: [{ type: 'bool' }] },
] as const;

// Minimal Standard Staking ABI
export const STAKING_ABI = [
  { name: 'stakedBalance', type: 'function', stateMutability: 'view', inputs: [{ name: 'account', type: 'address' }], outputs: [{ type: 'uint256' }] },
  { name: 'earned', type: 'function', stateMutability: 'view', inputs: [{ name: 'account', type: 'address' }], outputs: [{ type: 'uint256' }] },
  { name: 'stake', type: 'function', stateMutability: 'nonpayable', inputs: [{ name: 'amount', type: 'uint256' }], outputs: [] },
  { name: 'withdraw', type: 'function', stateMutability: 'nonpayable', inputs: [{ name: 'amount', type: 'uint256' }], outputs: [] },
  { name: 'getReward', type: 'function', stateMutability: 'nonpayable', inputs: [], outputs: [] },
  { name: 'apr', type: 'function', stateMutability: 'view', inputs: [], outputs: [{ type: 'uint256' }] },
] as const;


export function useStakingData() {
  const { address, isConnected } = useAccount();

  // Read Token Balance
  const { data: tokenBalanceData, refetch: refetchTokenBalance } = useReadContract({
    address: TOKEN_CONTRACT_ADDRESS,
    abi: ERC20_ABI,
    functionName: 'balanceOf',
    args: address ? [address] : undefined,
    query: { enabled: isConnected && address !== undefined },
  });

  // Read Staked Balance
  const { data: stakedBalanceData, refetch: refetchStaked } = useReadContract({
    address: STAKING_CONTRACT_ADDRESS,
    abi: STAKING_ABI,
    functionName: 'stakedBalance',
    args: address ? [address] : undefined,
    query: { enabled: isConnected && address !== undefined },
  });

  // Read Earned Rewards
  const { data: earnedRewardsData, refetch: refetchEarned } = useReadContract({
    address: STAKING_CONTRACT_ADDRESS,
    abi: STAKING_ABI,
    functionName: 'earned',
    args: address ? [address] : undefined,
    query: { enabled: isConnected && address !== undefined },
  });

  // Since we have dummy addresses, wagmi might fail or return 0. 
  // Let's provide some mock data for the visual UI to look good if disconnected or zero address
  const isDummyAddress = STAKING_CONTRACT_ADDRESS === "0x0000000000000000000000000000000000000000";
  
  const tokenBalance = isDummyAddress && isConnected ? "1000.00" : (tokenBalanceData ? formatUnits(tokenBalanceData, 18) : "0");
  const stakedBalance = isDummyAddress && isConnected ? "250.00" : (stakedBalanceData ? formatUnits(stakedBalanceData, 18) : "0");
  const earnedRewards = isDummyAddress && isConnected ? "12.45" : (earnedRewardsData ? formatUnits(earnedRewardsData, 18) : "0");
  
  // Market APR (Mocked or from contract)
  const apr = "12.5"; // Hardcoded mockup, normally read from contract

  const refetchAll = () => {
    refetchTokenBalance();
    refetchStaked();
    refetchEarned();
  };

  return {
    tokenBalance,
    stakedBalance,
    earnedRewards,
    apr,
    refetchAll
  };
}

export function useStakingActions() {
  const { writeContractAsync, isPending: isWriting } = useWriteContract();
  
  // Action: Stake
  const stake = async (amountStr: string) => {
    const amount = parseUnits(amountStr, 18);
    
    // First approve, then stake. For simplicity in this demo hook, we just call stake.
    // In production, you'd check allowance and approve first.
    return await writeContractAsync({
      address: STAKING_CONTRACT_ADDRESS,
      abi: STAKING_ABI,
      functionName: 'stake',
      args: [amount],
    });
  };

  // Action: Unstake
  const unstake = async (amountStr: string) => {
    const amount = parseUnits(amountStr, 18);
    return await writeContractAsync({
      address: STAKING_CONTRACT_ADDRESS,
      abi: STAKING_ABI,
      functionName: 'withdraw',
      args: [amount],
    });
  };

  // Action: Claim Rewards
  const claim = async () => {
    return await writeContractAsync({
      address: STAKING_CONTRACT_ADDRESS,
      abi: STAKING_ABI,
      functionName: 'getReward',
    });
  };

  return {
    stake,
    unstake,
    claim,
    isWriting
  };
}
