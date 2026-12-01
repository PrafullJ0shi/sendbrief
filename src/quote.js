const { ASSETS } = require("./assets");

const USD_DECIMALS = 6;
const RATE_DECIMALS = 8;

function toUnits(text, decimals) {
  const raw = String(text).trim();
  if (!raw) throw new Error("empty amount");
  if (!/^\d+(\.\d+)?$/.test(raw)) throw new Error("not a number: " + raw);
  const parts = raw.split(".");
  if (parts.length > 2) throw new Error("not a number: " + raw);
  const whole = parts[0];
  const frac = parts[1] || "";
  if (frac.length > decimals) throw new Error("too many decimal places: " + raw);
  return BigInt(whole) * 10n ** BigInt(decimals) + BigInt(frac.padEnd(decimals, "0"));
}

function fromUnits(units, decimals, display) {
  const neg = units < 0n;
  const n = neg ? -units : units;
  const base = 10n ** BigInt(decimals);
  const whole = n / base;
  const frac = (n % base).toString().padStart(decimals, "0").slice(0, display);
  const sign = neg ? "-" : "";
  if (display === 0) return sign + whole.toString();
  return sign + whole.toString() + "." + frac;
}

function formatGrouped(text) {
  const [w, f] = text.split(".");
  const signed = w.startsWith("-");
  const digits = signed ? w.slice(1) : w;
  const grouped = digits.replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  return (signed ? "-" : "") + grouped + (f != null ? "." + f : "");
}

function brief(opts) {
  const usdText = opts.usd;
  const to = opts.to;
  const rates = opts.rates;
  const asset = ASSETS[to];
  if (!asset) throw new Error("unknown destination: " + to + ". Use " + Object.keys(ASSETS).join(", "));
  const usd = toUnits(usdText, USD_DECIMALS);
  if (usd <= 0n) throw new Error("send amount must be greater than zero");
  const rateVal = rates && rates[asset.fiat];
  if (rateVal == null) throw new Error("no mid-market rate for " + asset.fiat);
  const rate = toUnits(String(rateVal), RATE_DECIMALS);
  if (rate <= 0n) throw new Error("rate must be greater than zero");
  // local_e6 = usd_e6 * rate_e8 / 10^8, then scale to the asset's display decimals via 6.
  const localE6 = (usd * rate) / (10n ** BigInt(RATE_DECIMALS));
  const display = asset.displayDecimals;
  // show display decimals, rounded half-up from the leftover 6-display digits
  const scale = 10n ** BigInt(6 - display);
  const q = localE6 / scale;
  const r = localE6 % scale;
  const rounded = q + (r * 2n >= scale ? 1n : 0n);
  const localText = fromUnits(rounded, display, display);
  return {
    usd: fromUnits(usd, USD_DECIMALS, 2),
    usdUnits: usd.toString(),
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
    token: (asset.networks && asset.networks[opts.network]) || null,
  };
}

module.exports = { ASSETS, toUnits, fromUnits, formatGrouped, brief, USD_DECIMALS, RATE_DECIMALS };
