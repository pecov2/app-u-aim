document.addEventListener('DOMContentLoaded', function () {
  var N = window.NU, F = window.FD, $ = function (s) { return document.querySelector(s); };
  $('#nus').innerHTML = N.map(function (n) { return '<button type="button" class="nb" data-n="' + n[0] + '">' + n[1] + '</button>'; }).join('');
  $('#nfoods').innerHTML = Object.keys(F).map(function (k) { var f = F[k]; return '<div class="nf" data-k="' + k + '">' + window.MZ.icon(f[1], f[2], 46) + '<b>' + f[0] + '</b></div>'; }).join('');
  function show(n) { document.querySelectorAll('.nb').forEach(function (b) { b.classList.toggle('on', b.dataset.n === n); b.setAttribute('aria-pressed', b.dataset.n === n); }); document.querySelectorAll('.nf').forEach(function (f) { f.classList.toggle('hit', F[f.dataset.k][3].indexOf(n) >= 0); }); var c = window.ZK.cards.filter(function (x) { return x[0] === n; })[0]; $('#nnote').innerHTML = '<b>' + c[1] + '</b> ― ' + c[6] + '。<button type="button" class="lnk" data-z="' + n + '">くわしく読む →</button>'; }
  $('#nus').addEventListener('click', function (e) { var b = e.target.closest('.nb'); if (b) show(b.dataset.n); });
  show('b12');
});
