# Method

sendbrief converts a USD send amount into a local Celo stablecoin amount using
a mid-market FX rate.

The destinations are the corridor assets named in the Agents Open for Business
Stablecoin Corridors track: cNGN, IDRX, wARS, wBRL, wMXN and wCOP. Each is
priced one-for-one from its fiat pair (NGN, IDR, ARS, BRL, MXN, COP). There is
no spread and no on-chain swap.

Amounts and rates are converted to integers (USD to 6 decimal places, rates to
8) and multiplied in integer arithmetic. The local amount is then rounded
half-up to two decimal places. The same functions live in `src/quote.js` and
`docs/quote.js`.

The bundled rate file is a snapshot of `https://open.er-api.com/v6/latest/USD`.
See `docs/data/SOURCE.txt`. These rates are not Textile FX quotes.

A seller at `GET /brief?usd=250&to=cNGN` is priced at $0.01 USDC (10,000 base
units) over x402, scheme `exact`. The default seller is a mock: a request
without a payment returns HTTP 402 and a `payment-required` header; a request
with `PAYMENT-SIGNATURE: mock:ok` returns the brief and a `payment-response`
that says settlement did not happen. A live seller, against the Celo
facilitator, is documented in `scripts/live-seller.md`.
