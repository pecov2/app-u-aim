document.addEventListener('DOMContentLoaded', function () {
  var M = window.MB, MAP = window.MAP, C = {}, $ = function (s) { return document.querySelector(s); };
  window.ZK.cards.forEach(function (c) { C[c[0]] = c; });
  $('#mbs').innerHTML = M.map(function (m) { return '<button type="button" class="mb" data-m="' + m[0] + '" style="--c:' + m[2] + '">' + m[1] + '</button>'; }).join('');
  $('#mfoods').innerHTML = Object.keys(MAP).map(function (k) { var c = C[k]; return '<button type="button" class="mf" data-k="' + k + '" data-z="' + k + '">' + window.MZ.icon(c[5], c[4], 48) + '<b>' + c[1] + '</b></button>'; }).join('');
  function show(m) { document.querySelectorAll('.mb').forEach(function (b) { b.classList.toggle('on', b.dataset.m === m); b.setAttribute('aria-pressed', b.dataset.m === m); }); document.querySelectorAll('.mf').forEach(function (f) { f.classList.toggle('hit', MAP[f.dataset.k].indexOf(m) >= 0); }); var n = M.filter(function (x) { return x[0] === m; })[0][1]; $('#mnote').textContent = n + 'が働く発酵食品:' + Object.keys(MAP).filter(function (k) { return MAP[k].indexOf(m) >= 0; }).length + '種類'; }
  $('#mbs').addEventListener('click', function (e) { var b = e.target.closest('.mb'); if (b) show(b.dataset.m); });
  show('koji');
});
