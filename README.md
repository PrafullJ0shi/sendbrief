<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="docs/assets/banner-dark.png">
    <img alt="sendbrief: a payout brief for a USD-to-local-stablecoin send on Celo" src="docs/assets/banner-light.png" width="100%">
  </picture>
</p>

<p align="center">
  <a href="LICENSE"><img alt="License: MIT" src="https://img.shields.io/badge/license-MIT-154360"></a>
  <img alt="Node.js 18+" src="https://img.shields.io/badge/node-18%2B-154360">
  <img alt="Celo stablecoins: 6 assets" src="https://img.shields.io/badge/Celo%20stablecoins-6%20assets-154360">
  <img alt="Tests: 8 passed" src="https://img.shields.io/badge/node%20--test-8%20passed-154360">
  <img alt="x402: mock seller" src="https://img.shields.io/badge/x402-mock%20seller-154360">
</p>

# sendbrief: a Celo stablecoin payout quote agent with x402 and ERC-8004

**sendbrief** tells you how much local stablecoin a US dollar amount becomes on
[Celo](https://celo.org), and writes it as a dated payout brief with its rate source. It covers
six Celo local stablecoins: cNGN, IDRX, wARS, wBRL, wMXN and wCOP. It is a Node.js command-line
tool, a web page, and a small agent that sells each brief for $0.01 USDC over the
[x402](https://x402.org) payment protocol, with an ERC-8004 agent card.

**Live demo:** [prafullj0shi.github.io/sendbrief](https://prafullj0shi.github.io/sendbrief/)

![The sendbrief page: $250 into cNGN at a dated mid-market rate](docs/assets/demo.png)

The page computes the brief in the browser from a bundled rate snapshot. It does not send a
payment.

## What it does

- Converts a USD amount into one of six Celo local stablecoins at a dated mid-market rate,
  using integer arithmetic so rounding is predictable.
- Prints a brief that names the rate, its timestamp and its source.
- Runs an HTTP seller: `GET /brief` answers HTTP 402 until a payment header is present, then
  returns the brief. The default seller is a mock and settles nothing.
- Publishes an ERC-8004 registration file, [docs/agent.json](docs/agent.json), so the agent can
  be listed in an on-chain agent registry.

## Why it matters

Someone paying a supplier in naira, rupiah or pesos first needs a clear number: how much local
currency $250 is, at a dated rate, with the source written down. sendbrief is that slip, and it
never claims a swap was executed.

## Status

Version 0.1.0. What is true today ([full results](docs/RESULTS.md)):

- `npm test` reports **8 passed, 0 failed**.
- On the bundled snapshot (1 December 2026, 5:32 AM IST, from
  [open.er-api.com](https://open.er-api.com/v6/latest/USD)), **$250.00 into cNGN is
  342,722.88 cNGN**, at 1 USD = 1,370.891532 NGN.
- The mock seller returns HTTP 402 without a payment and HTTP 200 with
  `PAYMENT-SIGNATURE: mock:ok`. No Celo transaction is sent.
- The project is enrolled in the Loops House attribution program with tag `celo_22e00bf7221f`
  ([docs/data/attribution.txt](docs/data/attribution.txt)). No mainnet transaction has been made.

## Quick start (Windows)

You need [Node.js 18+](https://nodejs.org) and [Git](https://git-scm.com). In PowerShell:

```powershell
git clone https://github.com/PrafullJ0shi/sendbrief
cd sendbrief
node src/cli.js brief 250 cNGN
npm start
```

Open http://localhost:8000 for the page, or open `docs/index.html` directly. There are no npm
dependencies to install. The same commands work on macOS and Linux.

## Usage

```powershell
node src/cli.js brief 250 cNGN      # $250 into Nigerian naira stablecoin
node src/cli.js brief 1.50 wBRL     # $1.50 into Brazilian real stablecoin: 8.34 wBRL
```

Run the mock x402 seller and call it:

```powershell
npm run seller
curl.exe -i "http://localhost:3000/brief?usd=250&to=cNGN"
curl.exe -i -H "PAYMENT-SIGNATURE: mock:ok" "http://localhost:3000/brief?usd=250&to=cNGN"
```

The first call returns HTTP 402 with the payment requirements. The second returns the brief,
and its `payment-response` header states that no settlement took place.

For a live x402 seller on Celo Sepolia and ERC-8004 registration, see
[scripts/live-seller.md](scripts/live-seller.md) and
[scripts/register-8004.md](scripts/register-8004.md). Keys stay in environment variables.

## How it works

```mermaid
flowchart LR
  R["docs/data/rates.json<br/>dated USD rates"] --> Q["quote.js<br/>integer conversion"]
  Q --> C["cli.js<br/>brief"]
  Q --> P["docs/index.html<br/>browser brief"]
  Q --> S["seller.js<br/>GET /brief"]
  S -->|"no payment: HTTP 402"| U["buyer agent"]
  U -->|"PAYMENT-SIGNATURE"| S
```

`quote.js` converts with integers at the asset's decimals and rounds down. The seller follows
the x402 flow: it answers 402 with the price and pay-to address, and returns the brief only
when a payment header is present. Details: [docs/METHOD.md](docs/METHOD.md).

## Tests

```powershell
npm test
```

Result on 1 December 2026: 8 passed, 0 failed (quote maths and the seller's 402 and 200 paths).

## Project structure

```text
src/quote.js          integer mid-market conversion
src/seller.js         mock x402 seller
src/cli.js            brief and rate-refresh commands
src/assets.js         the six Celo stablecoins and their decimals
docs/index.html       the demo page
docs/data/rates.json  bundled rate snapshot (source in docs/data/SOURCE.txt)
docs/agent.json       ERC-8004 registration file
scripts/*.md          live seller and registration steps
tests/                Node test runner suites
```

## Documentation

[Method](docs/METHOD.md) · [Results](docs/RESULTS.md) · [Roadmap](docs/ROADMAP.md) ·
[Changelog](CHANGELOG.md) · [Design notes](DESIGN.md)

## Roadmap

- Point the seller at the Celo Sepolia x402 facilitator and record a settlement transaction.
- Register the ERC-8004 card on Celo, with the attribution tag on its transactions.
- Optionally replace mid-market FX with a live on-chain FX quote, clearly labelled.

## Limits

- Rates are mid-market FX from a dated snapshot, not a quote you can settle at.
- The seller is a mock by default. No x402 payment has been settled and no Celo mainnet
  transaction has been made from this repository.
- Six assets only, and the snapshot has to be refreshed by hand (`node src/cli.js refresh-rates`).

## Credits

Mid-market rates from the open ExchangeRate-API endpoint, dated in `docs/data/SOURCE.txt`.
Fonts: Gabarito and Atkinson Hyperlegible (SIL Open Font License). This project was built with
AI-assisted coding. Every figure in this README comes from a script in this repository and can
be re-run.

## Licence

MIT. See [LICENSE](LICENSE).
