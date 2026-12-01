const test = require("node:test");
const assert = require("node:assert/strict");
const path = require("path");
const { brief, toUnits, fromUnits } = require("../src/quote");
const { loadRates } = require("../src/load-rates");

const snap = loadRates();

test("snapshot has the six corridor fiats and a source", () => {
  for (const k of ["NGN", "IDR", "ARS", "BRL", "MXN", "COP"]) {
    assert.ok(snap.rates[k] > 0, k);
  }
  assert.match(snap.source, /open\.er-api\.com/);
  assert.ok(snap.notice.includes("not a Textile"));
});

test("250 USD to cNGN uses integer math against the snapshot", () => {
  const b = brief({ usd: "250", to: "cNGN", rates: snap.rates, rateTime: snap.time_last_update_utc, source: snap.source, notice: snap.notice });
  // 250 * 1370.891532 = 342722.883, half-up to 2 dp = 342722.88
  assert.equal(b.local, "342722.88");
  assert.equal(b.usd, "250.00");
  assert.equal(b.to, "cNGN");
  assert.equal(b.fiat, "NGN");
  assert.equal(b.rate, "1370.891532");
  assert.ok(b.notice.includes("not a Textile"));
});

test("small send and an 18-decimal asset still display two decimals", () => {
  const b = brief({ usd: "1.50", to: "wBRL", rates: { BRL: "5.55799" } });
  // 1.50 * 5.55799 = 8.336985 → 8.34
  assert.equal(b.local, "8.34");
});

test("rejects a zero send, a bad asset and a malformed amount", () => {
  assert.throws(() => brief({ usd: "0", to: "cNGN", rates: snap.rates }), /greater than zero/);
  assert.throws(() => brief({ usd: "10", to: "USDT", rates: snap.rates }), /unknown destination/);
  assert.throws(() => brief({ usd: "12.3.4", to: "cNGN", rates: snap.rates }), /not a number/);
  assert.throws(() => brief({ usd: "1.1234567", to: "cNGN", rates: snap.rates }), /too many decimal places/);
});

test("toUnits / fromUnits round-trip six decimal USD", () => {
  const n = toUnits("250.50", 6);
  assert.equal(n, 250500000n);
  assert.equal(fromUnits(n, 6, 2), "250.50");
});
