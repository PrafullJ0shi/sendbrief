#!/usr/bin/env node
const fs = require("fs");
const path = require("path");
const { brief, ASSETS } = require("./quote");
const { loadRates } = require("./load-rates");

const cmd = process.argv[2] || "help";

if (cmd === "brief") {
  const usd = process.argv[3];
  const to = process.argv[4];
  if (!usd || !to) {
    console.error("usage: node src/cli.js brief <usd> <asset>");
    console.error("assets: " + Object.keys(ASSETS).join(", "));
    process.exit(2);
  }
  const snap = loadRates();
  const b = brief({
    usd,
    to,
    rates: snap.rates,
    rateTime: snap.time_last_update_utc,
    source: snap.source,
    notice: snap.notice,
  });
  console.log("sendbrief (mid-market, not a Textile fill)");
  console.log("send     " + b.usdDisplay + " USD");
  console.log("into     " + b.to + " (" + b.fiatName + ")");
  console.log("rate     1 USD = " + b.rate + " " + b.fiat);
  console.log("payout   " + b.localDisplay + " " + b.to);
  if (b.rateTime) console.log("as of    " + b.rateTime);
  if (b.notice) console.log(b.notice);
} else if (cmd === "refresh-rates") {
  const url = "https://open.er-api.com/v6/latest/USD";
  fetch(url).then((r) => {
    if (!r.ok) throw new Error("HTTP " + r.status);
    return r.json();
  }).then((d) => {
    const need = ["NGN", "IDR", "ARS", "BRL", "MXN", "COP"];
    const rates = {};
    for (const k of need) {
      if (d.rates[k] == null) throw new Error("endpoint missing " + k);
      rates[k] = d.rates[k];
    }
    const snap = {
      source: url,
      provider: d.provider,
      time_last_update_utc: d.time_last_update_utc,
      time_last_update_unix: d.time_last_update_unix,
      base: "USD",
      notice: "Mid-market FX from the open ExchangeRate-API endpoint, not a Textile FX on-chain quote and not a fill you can settle.",
      rates,
    };
    const out = path.join(__dirname, "..", "docs", "data", "rates.json");
    fs.writeFileSync(out, JSON.stringify(snap, null, 2) + "\n");
    console.log("wrote " + out);
    console.log("as of " + snap.time_last_update_utc);
  }).catch((err) => {
    console.error(err.message || err);
    process.exit(1);
  });
} else {
  console.log("usage:");
  console.log("  node src/cli.js brief <usd> <asset>");
  console.log("  node src/cli.js refresh-rates");
  console.log("assets: " + Object.keys(require("./assets").ASSETS).join(", "));
}
