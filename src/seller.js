#!/usr/bin/env node
/** Mock x402 seller for local tests. Does not move tokens or call a facilitator. */
const http = require("http");
const url = require("url");
const { brief } = require("./quote");
const { loadRates } = require("./load-rates");
const { USDC } = require("./assets");
const { PRICE_USDC, currentNetwork } = require("./config");

const port = Number(process.env.SELLER_PORT) || 3000;
const snap = loadRates();
const net = currentNetwork();
const payTo = process.env.SELLER_PAY_TO || "0x0000000000000000000000000000000000000000";

function b64(obj) {
  return Buffer.from(JSON.stringify(obj), "utf8").toString("base64");
}
function fromB64(s) {
  return JSON.parse(Buffer.from(s, "base64").toString("utf8"));
}

function requirements() {
  const asset = USDC.networks[net.caip];
  return {
    x402Version: 2,
    accepts: [
      {
        scheme: "exact",
        network: net.caip,
        payTo,
        asset,
        amount: PRICE_USDC,
        extra: { name: USDC.extraName, version: USDC.extraVersion },
      },
    ],
    mock: true,
    notice: "This seller is a local mock. It does not settle on Celo.",
  };
}

function writeBrief(usd, to) {
  return brief({
    usd,
    to,
    rates: snap.rates,
    rateTime: snap.time_last_update_utc,
    source: snap.source,
    notice: snap.notice,
    network: net.caip,
  });
}

function hasMockPayment(req) {
  const raw = req.headers["payment-signature"] || req.headers["x-payment"] || "";
  if (!raw) return false;
  try {
    const body = raw.startsWith("{") ? JSON.parse(raw) : fromB64(raw);
    return body && (body.mock === true || body.scheme === "exact");
  } catch {
    return raw === "mock" || raw.startsWith("mock:");
  }
}

const server = http.createServer((req, res) => {
  const parsed = url.parse(req.url, true);
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type, PAYMENT-SIGNATURE, X-PAYMENT");
  if (req.method === "OPTIONS") { res.writeHead(204); return res.end(); }

  if (parsed.pathname === "/health") {
    res.writeHead(200, { "Content-Type": "application/json" });
    return res.end(JSON.stringify({ ok: true, mode: "mock", network: net.caip }));
  }

  if (parsed.pathname !== "/brief") {
    res.writeHead(404, { "Content-Type": "application/json" });
    return res.end(JSON.stringify({ error: "not found" }));
  }

  const usd = parsed.query.usd;
  const to = parsed.query.to;
  if (!hasMockPayment(req)) {
    const reqs = requirements();
    res.writeHead(402, {
      "Content-Type": "application/json",
      "payment-required": b64(reqs),
    });
    return res.end("{}");
  }

  try {
    const body = writeBrief(usd, to);
    const receipt = { mock: true, settled: false, notice: "No on-chain settlement. Start the live seller to pay on Celo Sepolia." };
    res.writeHead(200, {
      "Content-Type": "application/json",
      "payment-response": b64(receipt),
    });
    res.end(JSON.stringify(body, null, 2));
  } catch (err) {
    res.writeHead(400, { "Content-Type": "application/json" });
    res.end(JSON.stringify({ error: err.message || String(err) }));
  }
});

if (require.main === module) {
  server.listen(port, () => console.log("sendbrief mock seller on http://localhost:" + port + " (does not settle on-chain)"));
}

module.exports = { server, requirements, writeBrief, hasMockPayment, b64, fromB64 };
