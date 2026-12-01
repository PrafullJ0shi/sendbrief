<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="docs/assets/banner-dark.png">
    <img alt="sendbrief: a payout brief for a USD-to-local-stablecoin send on Celo" src="docs/assets/banner-light.png" width="100%">
  </picture>
</p>

<p align="center">
  <a href="LICENSE"><img alt="License: MIT" src="https://img.shields.io/badge/license-MIT-154360"></a>
  <img alt="Tests: 8 passed" src="https://img.shields.io/badge/node%20--test-8%20passed-154360">
  <a href="docs/RESULTS.md"><img alt="250 USD to cNGN is 342,722.88" src="https://img.shields.io/badge/250%20USD%20cNGN-342%2C722.88-154360"></a>
</p>

**sendbrief** writes a dated payout brief for sending a USD amount into a local
Celo stablecoin (cNGN, IDRX, wARS, wBRL, wMXN or wCOP). The figure is
mid-market FX, not a Textile FX fill you can settle. A live seller, when
keys are present, charges $0.01 USDC per brief over x402.

**Try the page:** [prafullj0shi.github.io/sendbrief](https://prafullj0shi.github.io/sendbrief/)

The page computes the brief in the browser from a bundled rate snapshot. It
does not send a payment.

## Why

A workshop that needs to pay a supplier in naira, rupiah or another local
stablecoin first wants a clear number: how much local currency $250 is, at a
dated rate, with the source written on the slip. sendbrief is that slip. It
does not pretend to have executed the swap.

## Status

Version 0.1.0. What is true today ([full results](docs/RESULTS.md)):

- `node --test tests/*.test.js` reports 8 passed, 0 failed.
- On the bundled snapshot (1 December 2026, 00:02:31 UTC, 5:32 AM IST
  Asia/Calcutta, from [open.er-api.com](https://open.er-api.com/v6/latest/USD)),
  $250.00 into cNGN is **342,722.88 cNGN**, at 1 USD = 1,370.891532 NGN.
- Those figures are mid-market FX, not Textile FX fills.
- The default seller is a mock. `GET /brief` returns HTTP 402 without a
  payment, and HTTP 200 with `PAYMENT-SIGNATURE: mock:ok`. No Celo transaction
  is sent.

**Mainnet gap.** Agents Open for Business judges **Celo mainnet only**. This
repository ships a complete brief, a mock x402 loop, and an ERC-8004 card, and
it is wired for Celo Sepolia first. A mainnet payment would use real USDC or
USD₮. Do not spend personal funds. If official free faucet credits (CELO code
`PM2M4C`, USD₮ code `QXO4ND` on the event page) and a Loops attribution tag are
available, follow [scripts/live-seller.md](scripts/live-seller.md) and
[scripts/register-8004.md](scripts/register-8004.md). If a faucet asks for a
card or a deposit, stop.

## Use the page

Open the [live page](https://prafullj0shi.github.io/sendbrief/), or run it locally.

Windows (PowerShell or Command Prompt), with [Node.js 18+](https://nodejs.org):

```powershell
git clone https://github.com/PrafullJ0shi/sendbrief
cd sendbrief
node src/cli.js brief 250 cNGN
npm test
npm start
```

Then open http://localhost:8000. On macOS and Linux the same commands work.
You can also open `docs/index.html` directly in a browser.

1. Enter a USD amount and a destination asset.
2. Click **Write the brief**.

## Run the mock seller

```powershell
npm run seller
curl -i "http://localhost:3000/brief?usd=250&to=cNGN"
curl -i -H "PAYMENT-SIGNATURE: mock:ok" "http://localhost:3000/brief?usd=250&to=cNGN"
```

The second call returns the brief. The `payment-response` header states that
settlement did not happen.

## Live x402 and ERC-8004

See [scripts/live-seller.md](scripts/live-seller.md) and
[scripts/register-8004.md](scripts/register-8004.md). Keys stay in the
environment. The agent card is [docs/agent.json](docs/agent.json).

## Tests

```powershell
npm test
```

## Project layout

```text
src/quote.js          integer mid-market conversion
src/seller.js         mock x402 seller
src/cli.js            brief and rate-refresh commands
docs/index.html       the demo page
docs/data/rates.json  bundled snapshot (see docs/data/SOURCE.txt)
docs/agent.json       ERC-8004 registration file
tests/                Node test runner
```

## Documentation

[Method](docs/METHOD.md) · [Results](docs/RESULTS.md) · [Roadmap](docs/ROADMAP.md) ·
[Changelog](CHANGELOG.md) · [Design notes](DESIGN.md)

## Credits

Fonts: Gabarito and Atkinson Hyperlegible (SIL Open Font License). Mid-market
rates: open ExchangeRate-API endpoint, as dated in `docs/data/SOURCE.txt`.
This project was built with AI-assisted coding. Every figure in the README
comes from a script in this repository and can be re-run.

## Licence

MIT. See [LICENSE](LICENSE).
