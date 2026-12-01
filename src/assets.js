/** Destination assets named in the Stablecoin Corridors brief. */
const ASSETS = {
  cNGN: {
    symbol: "cNGN",
    name: "cNGN",
    fiat: "NGN",
    fiatName: "Nigerian naira",
    decimals: 6,
    displayDecimals: 2,
    networks: {
      "eip155:42220": "0xF6829D7393dAe24509eb1E52eE8e572e2E271a4F",
    },
  },
  IDRX: {
    symbol: "IDRX",
    name: "IDRX",
    fiat: "IDR",
    fiatName: "Indonesian rupiah",
    decimals: 6,
    displayDecimals: 2,
    // Not listed in the Celo x402 facilitator token table used for this repo.
    networks: {},
  },
  wARS: {
    symbol: "wARS",
    name: "Ripio wARS",
    fiat: "ARS",
    fiatName: "Argentine peso",
    decimals: 18,
    displayDecimals: 2,
    networks: {
      "eip155:42220": "0x0DC4F92879B7670e5f4e4e6e3c801D229129D90D",
    },
  },
  wBRL: {
    symbol: "wBRL",
    name: "Ripio wBRL",
    fiat: "BRL",
    fiatName: "Brazilian real",
    decimals: 18,
    displayDecimals: 2,
    networks: {
      "eip155:42220": "0xD76f5Faf6888e24D9F04Bf92a0c8B921FE4390e0",
    },
  },
  wMXN: {
    symbol: "wMXN",
    name: "Ripio wMXN",
    fiat: "MXN",
    fiatName: "Mexican peso",
    decimals: 18,
    displayDecimals: 2,
    networks: {
      "eip155:42220": "0x337E7456B420bD3481e7FA61fA9850343d610d34",
    },
  },
  wCOP: {
    symbol: "wCOP",
    name: "Ripio wCOP",
    fiat: "COP",
    fiatName: "Colombian peso",
    decimals: 18,
    displayDecimals: 2,
    networks: {
      "eip155:42220": "0x8a1D45e102e886510e891d2Ec656a708991e2D76",
    },
  },
};

const USDC = {
  extraName: "USDC",
  extraVersion: "2",
  decimals: 6,
  networks: {
    "eip155:11142220": "0x01C5C0122039549AD1493B8220cABEdD739BC44E",
    "eip155:42220": "0xcebA9300f2b948710d2653dD7B07f33A8B32118C",
  },
};

module.exports = { ASSETS, USDC };
