(function (root, factory) {
  if (typeof module === "object" && module.exports) module.exports = factory();
  else root.SendBrief = factory();
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  const ASSETS = {
    cNGN: { symbol: "cNGN", name: "cNGN", fiat: "NGN", fiatName: "Nigerian naira", displayDecimals: 2 },
    IDRX: { symbol: "IDRX", name: "IDRX", fiat: "IDR", fiatName: "Indonesian rupiah", displayDecimals: 2 },
    wARS: { symbol: "wARS", name: "Ripio wARS", fiat: "ARS", fiatName: "Argentine peso", displayDecimals: 2 },
    wBRL: { symbol: "wBRL", name: "Ripio wBRL", fiat: "BRL", fiatName: "Brazilian real", displayDecimals: 2 },
    wMXN: { symbol: "wMXN", name: "Ripio wMXN", fiat: "MXN", fiatName: "Mexican peso", displayDecimals: 2 },
    wCOP: { symbol: "wCOP", name: "Ripio wCOP", fiat: "COP", fiatName: "Colombian peso", displayDecimals: 2 },
  };
  const USD_DECIMALS = 6, RATE_DECIMALS = 8;

  function toUnits(text, decimals) {
    const raw = String(text).trim();
    if (!raw) throw new Error("empty amount");
    if (!/^\d+(\.\d+)?$/.test(raw)) throw new Error("not a number: " + raw);
    const parts = raw.split(".");
    if (parts.length > 2) throw new Error("not a number: " + raw);
    const frac = parts[1] || "";
    if (frac.length > decimals) throw new Error("too many decimal places: " + raw);
    return BigInt(parts[0]) * 10n ** BigInt(decimals) + BigInt(frac.padEnd(decimals, "0"));
  }
  function fromUnits(units, decimals, display) {
    const neg = units < 0n;
    const n = neg ? -units : units;
    const base = 10n ** BigInt(decimals);
    const whole = n / base;
    const frac = (n % base).toString().padStart(decimals, "0").slice(0, display);
    return (neg ? "-" : "") + whole.toString() + (display ? "." + frac : "");
  }
  function formatGrouped(text) {
    const [w, f] = text.split(".");
    const signed = w.startsWith("-");
    const digits = signed ? w.slice(1) : w;
    const grouped = digits.replace(/\B(?=(\d{3})+(?!\d))/g, ",");
    return (signed ? "-" : "") + grouped + (f != null ? "." + f : "");
  }
  function brief(opts) {
    const asset = ASSETS[opts.to];
    if (!asset) throw new Error("unknown destination: " + opts.to);
    const usd = toUnits(opts.usd, USD_DECIMALS);
    if (usd <= 0n) throw new Error("send amount must be greater than zero");
    const rateVal = opts.rates && opts.rates[asset.fiat];
    if (rateVal == null) throw new Error("no mid-market rate for " + asset.fiat);
    const rate = toUnits(String(rateVal), RATE_DECIMALS);
    if (rate <= 0n) throw new Error("rate must be greater than zero");
    const localE6 = (usd * rate) / (10n ** BigInt(RATE_DECIMALS));
    const display = asset.displayDecimals;
    const scale = 10n ** BigInt(6 - display);
    const q = localE6 / scale;
    const r = localE6 % scale;
    const rounded = q + (r * 2n >= scale ? 1n : 0n);
    const localText = fromUnits(rounded, display, display);
    return {
      usd: fromUnits(usd, USD_DECIMALS, 2),
      to: asset.symbol,
      name: asset.name,
      fiat: asset.fiat,
      fiatName: asset.fiatName,
      rate: fromUnits(rate, RATE_DECIMALS, 6),
      local: localText,
      localDisplay: formatGrouped(localText),
      usdDisplay: formatGrouped(fromUnits(usd, USD_DECIMALS, 2)),
      rateTime: opts.rateTime || null,
      source: opts.source || null,
      notice: opts.notice || null,
    };
  }
  return { ASSETS, brief, formatGrouped };
});
