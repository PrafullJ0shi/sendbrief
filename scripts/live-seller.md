# Live x402 seller (Celo Sepolia first)

The default `npm run seller` is a mock. It returns a 402 and, after a mock
payment header, the brief. It does not call the Celo facilitator and does not
move tokens.

A live loop needs a facilitator API key, a seller address, and a buyer with
testnet USDC. Official judging for Agents Open for Business counts **Celo
mainnet only**. Mainnet x402 uses real USDC or USD₮. Do not spend personal
funds. Use only the official free hackathon faucet codes, and only after you
have enrolled and have an attribution tag.

## Keys (never commit these)

- `X402_API_KEY` — create at https://x402.celo.org (connect a wallet, create a
  key). Sign in with GitHub if you want the mainnet free credits; skip gives
  testnet free credits only.
- `SELLER_PAY_TO` — the seller wallet that receives the $0.01 USDC. Register
  this PayTo address on the Loops House entry form.
- `BUYER_PRIVATE_KEY` — a **testnet-only** key used by the buyer client.
  Store it in `/workspace/secrets`, never in this repo.
- `X402_NETWORK` — `sepolia` (default) or `mainnet`.

## Packages

```bash
npm i @x402/hono @x402/core @x402/evm @x402/fetch hono @hono/node-server viem
```

Follow the official seller and buyer snippets in
https://x402.celo.org/skill.md (`@x402/*` v2, not the legacy `x402-express`
packages). Point the facilitator at:

- Sepolia: `https://api.x402.sepolia.celo.org`
- Mainnet: `https://api.x402.celo.org`

Price the brief as USDC `10000` base units ($0.01) with
`extra: { name: "USDC", version: "2" }`. On mainnet, if you charge USD₮, use
`extra: { name: "Tether USD", version: "1" }` and the mainnet USD₮ address
`0x48065fbBE25f71C9282ddf5e1cD6D6A887483D5E`. Do not use a bare `price: "$0.01"`.

Wire the Loops attribution tag into every mainnet transaction you want counted,
as the official page describes. A transaction sent without the tag cannot be
credited later. Testnet transactions do not count for judging.

## Testnet funds (free, browser)

- Testnet USDC: https://faucet.circle.com/ — select Celo Sepolia, paste the buyer address.
- Testnet CELO (only if you need gas, for example to register ERC-8004):
  https://faucet.celo.org

## Mainnet (only with free faucet credits)

Official page faucet codes, to be used in a browser on the official faucet
links under Resources: CELO `PM2M4C`, USD₮ `QXO4ND`. If those codes require a
card, a deposit, or any of your own mainnet funds, stop. Switch stays on
Sepolia and the gap is already stated in the README and the submission draft.
