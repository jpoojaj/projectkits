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
