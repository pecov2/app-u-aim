(function () {
  var P = window.PAIRS, $ = function (s) { return document.querySelector(s); };
  function card(id) { var c = window.ZK.cards.filter(function (x) { return x[0] === id; })[0]; return '<div class="pc" data-z="' + id + '" style="--c:' + c[4] + '">' + window.MZ.icon(c[5], c[4], 84) + '<b>' + c[1] + '</b><small>' + c[6] + '</small></div>'; }
  document.addEventListener('DOMContentLoaded', function () {
    $('#ptabs').innerHTML = P.map(function (p, i) { return '<button type="button" class="pt" data-p="' + i + '">' + p[2] + '</button>'; }).join('');
    function show(i) { var p = P[i]; $('#pv').innerHTML = '<div class="pp">' + card(p[0]) + '<span class="vs">西 ⇄ 東</span>' + card(p[1]) + '</div><p class="pn">' + p[3] + '</p>'; document.querySelectorAll('.pt').forEach(function (b) { b.classList.toggle('on', +b.dataset.p === i); b.setAttribute('aria-pressed', +b.dataset.p === i); }); }
    $('#ptabs').addEventListener('click', function (e) { var b = e.target.closest('[data-p]'); if (b) show(+b.dataset.p); });
    show(0);
  });
})();
