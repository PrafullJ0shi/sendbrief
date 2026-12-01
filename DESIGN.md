# Design

sendbrief is a payout brief for a USD-to-local-stablecoin send on Celo. The
page should feel like a short, dated slip: the send amount, the destination
asset, the mid-market rate and the local amount, with a clear note that this
is not an on-chain fill.

## Principles

1. The answer is the brief. It sits under a one-line summary of the send and
   the destination.
2. Money uses a fixed number of decimals and tabular figures. The conversion
   uses integer arithmetic, not the formatted text.
3. One accent colour, used only for the local amount on the brief.
4. The public page computes briefs from a bundled mid-market snapshot. It does
   not send a payment. A live x402 loop needs keys that stay in the
   environment and are never written to the page or the repo.
5. This repository is built against Celo Sepolia. Official hackathon judging
   counts Celo mainnet only. The README states that gap plainly.

## Tokens

| Role | Light | Dark | Use |
|---|---|---|---|
| paper | `#FAF9F6` | `#14161A` | background |
| ink | `#1B1D22` | `#ECEAE5` | text, primary button |
| muted | `#5B606B` | `#A2A6AF` | labels, secondary text, the rate note |
| rule | `#DAD7CF` | `#2C2F36` | rules, input borders, the brief box |
| accent | `#154360` | `#7BA7C4` | the local amount |

No gradients, shadows, glows or emoji. Corners are 4 px. Spacing steps are 4, 8, 16, 24, 40 px.

## Type

- **Gabarito** (OFL) for the name, section titles and the local amount.
- **Atkinson Hyperlegible** (OFL) for everything else.
