document.addEventListener('DOMContentLoaded', function () {
  var m = new Date().getMonth() + 1, sel = document.getElementById('mon'), out = document.getElementById('sea');
  sel.innerHTML = [1,2,3,4,5,6,7,8,9,10,11,12].map(function (i) { return '<option value="' + i + '"' + (i === m ? ' selected' : '') + '>' + i + '月</option>'; }).join('');
  function show() { var v = +sel.value, L = window.P.filter(function (p) { return p[6].indexOf(v) >= 0; });
    out.innerHTML = L.length ? L.map(function (p) { return '<button type="button" class="sp" data-z="' + p[0] + '" style="--c:' + p[4] + '">' + window.MZ.icon(p[5], p[4], 52) + '<b>' + p[1] + '</b><small>' + p[7] + '</small></button>'; }).join('') : '<p>この月の植物は準備中です。</p>'; }
  sel.addEventListener('change', show); show();
});
