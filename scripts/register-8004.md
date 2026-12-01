# Register the sendbrief agent on ERC-8004

Required for the Agents Open for Business entry. Official judging counts
Celo mainnet. Register on Celo Sepolia first if you are using only free
testnet funds.

Identity registry:

- Celo Sepolia: `0x8004A818BFB912233c491871b3d84c89A494BD9e`
- Celo mainnet: `0x8004A169FB4a3325136EB29fA0ceB6D2e539a432`

The agent registration file is served at:

https://prafullj0shi.github.io/sendbrief/agent.json

After GitHub Pages is live, register with Foundry (testnet-only key, never
commit it):

```bash
export PK=  # testnet-only private key
export RPC=https://forno.celo-sepolia.celo-testnet.org
export REGISTRY=0x8004A818BFB912233c491871b3d84c89A494BD9e
export URI=https://prafullj0shi.github.io/sendbrief/agent.json

cast send $REGISTRY "register(string)" $URI --rpc-url $RPC --private-key $PK
```

Record the transaction hash and the ERC-721 token id (the agent id) from the
Transfer event. Paste both, and the CCD-style explorer link for the
transaction, into the Loops House form. For mainnet, switch `RPC`, `REGISTRY`
and only use a key funded from the official free faucet codes — never from
personal funds.

The `register` function name follows the ERC-8004 identity registry used on
Celo. If a later registry revision uses a different signature, follow
https://docs.celo.org/build/agents/8004 and keep this file's addresses.
