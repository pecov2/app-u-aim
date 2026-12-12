(function () {
  var D = window.DICT, $ = function (s) { return document.querySelector(s); }, L = { a: ['動物由来', 'a'], p: ['植物由来', 'p'], b: ['どちらもある', 'b'] };
  function show() {
    var q = $('#dq').value.trim(), f = document.querySelector('[name=df]:checked').value;
    var R = D.filter(function (d) { return (!q || d[0].indexOf(q) >= 0 || d[2].indexOf(q) >= 0) && (f === 'all' || d[1] === f); });
    $('#dout').innerHTML = R.length ? R.map(function (d) { return '<div class="di ' + d[1] + '"><span class="tag">' + L[d[1]][0] + '</span><b>' + d[0] + '</b><p>' + d[2] + '</p></div>'; }).join('') : '<p>見つかりませんでした。原材料表示や、メーカーの情報をご確認ください。</p>';
    $('#dn').textContent = R.length + '件';
  }
  $('#dq').addEventListener('input', show); document.querySelectorAll('[name=df]').forEach(function (r) { r.addEventListener('change', show); }); show();
})();
