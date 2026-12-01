(function () {
  const $ = (id) => document.getElementById(id);
  let snap = null;

  function run() {
    $("error").textContent = "";
    if (!snap) return;
    try {
      const b = SendBrief.brief({
        usd: $("usd").value,
        to: $("to").value,
        rates: snap.rates,
        rateTime: snap.time_last_update_utc,
        source: snap.source,
        notice: snap.notice,
      });
      $("send").textContent = b.usdDisplay + " USD";
      $("into").textContent = b.to + " (" + b.fiatName + ")";
      $("rate").textContent = "1 USD = " + b.rate + " " + b.fiat;
      $("local").textContent = b.localDisplay + " " + b.to;
      $("asof").textContent = b.rateTime || "unknown";
      $("notice").textContent = b.notice || "";
      $("slip").hidden = false;
    } catch (err) {
      $("slip").hidden = true;
      $("error").textContent = err.message || String(err);
    }
  }

  $("run").addEventListener("click", run);
  fetch("data/rates.json")
    .then((r) => {
      if (!r.ok) throw new Error("HTTP " + r.status);
      return r.json();
    })
    .then((data) => { snap = data; run(); })
    .catch((err) => { $("error").textContent = "Could not load the rate snapshot: " + err; });
})();
