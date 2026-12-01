const PRICE_USDC = "10000"; // $0.01, 6 decimals
const NETWORKS = {
  sepolia: {
    caip: "eip155:11142220",
    name: "Celo Sepolia",
    chainId: 11142220,
    rpc: "https://forno.celo-sepolia.celo-testnet.org",
    explorer: "https://celo-sepolia.blockscout.com",
    facilitator: "https://api.x402.sepolia.celo.org",
    identityRegistry: "0x8004A818BFB912233c491871b3d84c89A494BD9e",
    reputationRegistry: "0x8004B663056A597Dffe9eCcC1965A193B7388713",
  },
  mainnet: {
    caip: "eip155:42220",
    name: "Celo",
    chainId: 42220,
    rpc: "https://forno.celo.org",
    explorer: "https://celoscan.io",
    facilitator: "https://api.x402.celo.org",
    identityRegistry: "0x8004A169FB4a3325136EB29fA0ceB6D2e539a432",
    reputationRegistry: "0x8004BAa17C55a88189AE136b182e5fdA19dE9b63",
  },
};

function currentNetwork() {
  return process.env.X402_NETWORK === "mainnet" ? NETWORKS.mainnet : NETWORKS.sepolia;
}

module.exports = { PRICE_USDC, NETWORKS, currentNetwork };
