import { defaultWagmiConfig } from '@web3modal/wagmi/react/config'
import { defineChain } from 'viem'

// Define World Chain Mainnet
export const worldChain = defineChain({
  id: 480,
  name: 'World Chain',
  network: 'worldchain',
  nativeCurrency: { name: 'ETH', symbol: 'ETH', decimals: 18 },
  rpcUrls: {
    default: { http: ['https://worldchain-mainnet.g.alchemy.com/public'] },
    public: { http: ['https://worldchain-mainnet.g.alchemy.com/public'] },
  },
  blockExplorers: {
    default: { name: 'Worldscan', url: 'https://worldscan.org' },
  },
})

// Web3Modal setup (Using a public standard demo ID, replace in production)
export const projectId = '3fcc6bba6f1de962d911bb5b5c3dba68' 

const metadata = {
  name: 'AquaStake',
  description: 'A beautiful Web3 Staking DApp on World Chain',
  url: 'https://aquastake.app', // origin must match your domain & subdomain
  icons: ['https://avatars.githubusercontent.com/u/37784886']
}

// Create wagmiConfig
export const config = defaultWagmiConfig({
  chains: [worldChain],
  projectId,
  metadata,
  enableWalletConnect: true,
  enableInjected: true,
  enableEIP6963: true,
  enableCoinbase: true,
})
