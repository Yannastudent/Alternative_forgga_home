/* Configurable product pages: option buttons change price, SKU and total; buy tiers show the saving in dollars */
(function () {
  var box = document.getElementById('cfg'); if (!box) return;
  var $ = function (s, r) { return (r || document).querySelector(s); }, $$ = function (s, r) { return [].slice.call((r || document).querySelectorAll(s)); };
  var money = function (n) { return '$' + n.toLocaleString('en-CA', { minimumFractionDigits: 2, maximumFractionDigits: 2 }); };
  var qty = $('#cqty'), tierBtns = $$('.cfg-t'), unit = 0, regular = 0;
  function state() {
    var sel = $$('.cfg-o[aria-pressed="true"]'); var p = 0, sku = null;
    sel.forEach(function (b) { if (b.dataset.price) p = parseFloat(b.dataset.price); if (b.dataset.sku) sku = b.dataset.sku; });
    return { price: p, sku: sku };
  }
  function render() {
    var s = state(); regular = s.price;
    var q = Math.max(1, parseInt(qty.value, 10) || 1);
    var tier = null; tierBtns.forEach(function (t) { if (t.getAttribute('aria-pressed') === 'true') tier = t; });
    var off = tier ? parseFloat(tier.dataset.off) : 0;
    unit = Math.round(regular * (1 - off) * 100) / 100;
    var priceEl = $('#cprice');
    priceEl.innerHTML = off ? '<span style="text-decoration:line-through;color:#6c6a6a;font-size:.6em;margin-right:8px">' + money(regular) + '</span>' + money(unit) : money(regular);
    if (s.sku) $('#csku').textContent = s.sku;
    $('#ctot').textContent = money(unit * q); $('#ctotq').textContent = q;
    var sv = $('#csave'); if (sv) { var saved = (regular - unit) * q; sv.textContent = saved > 0 ? 'You save ' + money(saved) + ' on ' + q + ' units.' : 'Choose 10 or 20 units to save.'; sv.style.color = saved > 0 ? '#2a7a3b' : '#555b63'; }
    tierBtns.forEach(function (t) { var o = parseFloat(t.dataset.off), qn = parseInt(t.dataset.q, 10); var sp = $('.cfg-ts', t); sp.textContent = o ? 'Save ' + money(regular * o * qn) + ' (' + money(Math.round(regular * (1 - o) * 100) / 100) + ' each)' : 'Regular price'; });
    var sp = document.querySelector('.pdp-sticky .ps-p'); if (sp) sp.textContent = money(unit);
  }
  document.addEventListener('click', function (e) {
    var o = e.target.closest('.cfg-o'); if (o) { $$('.cfg-o', o.parentNode).forEach(function (x) { x.setAttribute('aria-pressed', String(x === o)); }); render(); return; }
    var t = e.target.closest('.cfg-t'); if (t) { tierBtns.forEach(function (x) { x.setAttribute('aria-pressed', String(x === t)); }); qty.value = t.dataset.q; render(); return; }
    var st = e.target.closest('[data-cstep]'); if (st) { qty.value = Math.max(1, (parseInt(qty.value, 10) || 1) + parseInt(st.dataset.cstep, 10)); var n = parseInt(qty.value, 10); tierBtns.forEach(function (x) { x.setAttribute('aria-pressed', String(parseInt(x.dataset.q, 10) === n)); }); if (tierBtns.length && !tierBtns.some(function (x) { return x.getAttribute('aria-pressed') === 'true'; })) tierBtns[0].setAttribute('aria-pressed', 'true'); render(); }
  });
  qty.addEventListener('input', render);
  render();
})();
