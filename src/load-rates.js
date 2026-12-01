const fs = require("fs");
const path = require("path");

function loadRates(file) {
  const p = file || path.join(__dirname, "..", "docs", "data", "rates.json");
  const data = JSON.parse(fs.readFileSync(p, "utf8"));
  if (!data.rates) throw new Error("rates file has no rates object");
  return data;
}

module.exports = { loadRates };
