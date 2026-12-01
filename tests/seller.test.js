const test = require("node:test");
const assert = require("node:assert/strict");
const { server, fromB64 } = require("../src/seller");

function listen() {
  return new Promise((resolve) => {
    server.listen(0, "127.0.0.1", () => resolve(server.address().port));
  });
}

test("GET /brief without payment returns 402 and a payment-required header", async (t) => {
  const port = await listen();
  t.after(() => new Promise((r) => server.close(r)));
  const res = await fetch("http://127.0.0.1:" + port + "/brief?usd=250&to=cNGN");
  assert.equal(res.status, 402);
  const raw = res.headers.get("payment-required");
  assert.ok(raw);
  const body = fromB64(raw);
  assert.equal(body.x402Version, 2);
  assert.equal(body.mock, true);
  assert.equal(body.accepts[0].scheme, "exact");
  assert.equal(body.accepts[0].amount, "10000");
  assert.equal(body.accepts[0].network, "eip155:11142220");
  assert.equal(await res.text(), "{}");
});

test("GET /brief with a mock payment returns the cNGN brief", async (t) => {
  const port = await listen();
  t.after(() => new Promise((r) => server.close(r)));
  const res = await fetch("http://127.0.0.1:" + port + "/brief?usd=250&to=cNGN", {
    headers: { "PAYMENT-SIGNATURE": "mock:ok" },
  });
  assert.equal(res.status, 200);
  const receipt = fromB64(res.headers.get("payment-response"));
  assert.equal(receipt.mock, true);
  assert.equal(receipt.settled, false);
  const brief = await res.json();
  assert.equal(brief.local, "342722.88");
  assert.equal(brief.to, "cNGN");
});

test("GET /brief rejects a bad amount after payment", async (t) => {
  const port = await listen();
  t.after(() => new Promise((r) => server.close(r)));
  const res = await fetch("http://127.0.0.1:" + port + "/brief?usd=0&to=cNGN", {
    headers: { "PAYMENT-SIGNATURE": "mock:ok" },
  });
  assert.equal(res.status, 400);
});
