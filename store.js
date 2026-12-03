/* Buy-button logic. Settings live in store-config.js, not here. */
(function () {
  var cfg = window.STORE_CONFIG || { addons: {}, products: {} };
  var inr = function (n) { return "\u20B9" + Number(n).toLocaleString("en-IN"); };
  var isUrl = function (u) { return typeof u === "string" && /^https:\/\/\S+$/.test(u.trim()); };

  function setup(btn) {
    var key = btn.getAttribute("data-product");
    var p = cfg.products[key];
    var box = btn.closest(".buy, .bundle") || document;
    var note = box.querySelector(".buy-msg");
    if (!p) { btn.disabled = true; btn.textContent = "Payments opening soon"; return; }

    function state() {
      var picked = { doubt: false, report: false };
      box.querySelectorAll("input[data-addon]").forEach(function (c) {
        if (c.checked) picked[c.getAttribute("data-addon")] = true;
      });
      var total = p.price + (picked.doubt ? cfg.addons.doubt : 0) + (picked.report ? cfg.addons.report : 0);
      var slot = picked.doubt && picked.report ? "both" : picked.doubt ? "doubt" : picked.report ? "report" : "kit";
      var links = p.links || {};
      var url = isUrl(links[slot]) ? links[slot].trim() : isUrl(links.page) ? links.page.trim() : "";
      return { total: total, url: url };
    }

    function render() {
      var s = state();
      var isForm = /docs\.google\.com\/forms/.test(s.url);
      btn.textContent = (isForm ? "Order now \u00B7 " : "Buy now \u00B7 ") + inr(s.total);
      btn.classList.toggle("is-soon", !s.url);
      btn.setAttribute("aria-disabled", s.url ? "false" : "true");
      if (note) note.textContent = !s.url ? "Payments opening soon. Nothing is charged yet." : isForm ? "Opens our order form. Nothing is charged there; we message you the payment details." : "";
    }

    btn.addEventListener("click", function () {
      var s = state();
      if (!s.url) { if (note) note.textContent = "Payments opening soon. The store is not open yet, so no payment can be made."; return; }
      window.open(s.url, "_blank", "noopener");
    });
    box.querySelectorAll("input[data-addon]").forEach(function (c) { c.addEventListener("change", render); });
    render();
  }

  document.querySelectorAll(".buy-btn").forEach(setup);
})();

/* Build-your-own bundle */
(function () {
  var cfg = window.STORE_CONFIG, b = cfg && cfg.builder, root = document.getElementById("bundle-builder");
  if (!b || !root) return;
  var inr = function (n) { return "\u20B9" + Number(n).toLocaleString("en-IN"); };
  var list = root.querySelector(".bb-list"), totalEl = root.querySelector(".bb-total"), saveEl = root.querySelector(".bb-save"), btn = root.querySelector(".bb-btn"), hint = root.querySelector(".bb-hint");
  var keys = Object.keys(b.labels);
  keys.forEach(function (k) {
    var p = cfg.products[k]; if (!p) return;
    var l = document.createElement("label"); l.className = "bb-item";
    l.innerHTML = '<input type="checkbox" value="' + k + '"> <span class="bb-name"></span> <b></b>';
    l.querySelector(".bb-name").textContent = p.name; l.querySelector("b").textContent = inr(p.price);
    list.appendChild(l);
  });
  function calc() {
    var picked = [].slice.call(list.querySelectorAll("input:checked")).map(function (i) { return i.value; });
    var sum = picked.reduce(function (a, k) { return a + cfg.products[k].price; }, 0);
    var pct = 0; b.tiers.forEach(function (t) { if (picked.length >= t.min && t.pct > pct) pct = t.pct; });
    var total = Math.round(sum * (100 - pct) / 100);
    if (total > b.cap) total = b.cap;
    return { picked: picked, sum: sum, pct: pct, total: total };
  }
  function render() {
    var r = calc();
    if (!r.picked.length) { totalEl.textContent = inr(0); saveEl.textContent = ""; btn.classList.add("is-soon"); hint.textContent = "Tick the kits you want. The more you pick, the bigger the discount."; return; }
    totalEl.textContent = inr(r.total);
    var saved = r.sum - r.total;
    saveEl.textContent = saved > 0 ? "You save " + inr(saved) + (r.pct ? " (" + r.pct + "% off)" : "") + ", instead of " + inr(r.sum) : "";
    btn.classList.remove("is-soon");
    var next = null; b.tiers.slice().sort(function (a, c) { return a.min - c.min; }).forEach(function (t) { if (!next && t.min > r.picked.length) next = t; });
    hint.textContent = next ? "Add " + (next.min - r.picked.length) + " more for " + next.pct + "% off." : "Best discount applied.";
    btn.textContent = "Order now \u00B7 " + inr(r.total);
  }
  btn.addEventListener("click", function () {
    var r = calc(); if (!r.picked.length) { hint.textContent = "Tick at least one kit first."; return; }
    var u = b.formUrl; r.picked.forEach(function (k) { u += "&" + b.kitField + "=" + encodeURIComponent(b.labels[k]).replace(/%20/g, "+"); });
    window.open(u, "_blank", "noopener");
  });
  list.addEventListener("change", render); render();
})();

/* Cloudflare Web Analytics (pages.dev only, no individual tracking) */
if (location.hostname === 'projectkits.pages.dev') {
  var cfb = document.createElement('script');
  cfb.type = 'module';
  cfb.src = 'https://static.cloudflareinsights.com/beacon.min.js';
  cfb.setAttribute('data-cf-beacon', '{"token": "c543c482303a40908574c3629c79f91a"}');
  document.head.appendChild(cfb);
}
