# Results

Measured on 1 December 2026 against the bundled snapshot
`docs/data/rates.json`. Re-run with `node --test tests/*.test.js` and
`node src/cli.js brief 250 cNGN`.

- Unit and seller tests: **8 passed, 0 failed.**
- Snapshot timestamp: 1 December 2026, 00:02:31 UTC (5:32 AM IST, Asia/Calcutta),
  from https://open.er-api.com/v6/latest/USD.
- Mid-market rate used: 1 USD = 1,370.891532 NGN.
- A send of **$250.00** into cNGN produces a payout brief of **342,722.88 cNGN**.
- A send of $1.50 into wBRL at 5.55799 BRL per USD produces **8.34 wBRL**.
- `GET /brief` without a payment header returns HTTP 402. With
  `PAYMENT-SIGNATURE: mock:ok` it returns HTTP 200 and the same 342,722.88 cNGN
  brief. The mock receipt states that no on-chain settlement took place.

These figures are mid-market FX, not Textile FX fills, and not Celo mainnet
payments. A live x402 settlement was not broadcast from this repository.

- Loops House enrollment is complete. The attribution tag is `celo_22e00bf7221f` (also in `docs/data/attribution.txt`). Official judging is still Celo mainnet only; this tag must be applied to any later mainnet transaction that should be counted. Do not spend personal funds.
