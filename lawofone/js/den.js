(function () {
  var D = window.DEN, box = document.getElementById('den'), info = document.getElementById('deni');
  box.innerHTML = D.slice().reverse().map(function (d) { return '<button type="button" class="dn" data-d="' + d[0] + '" style="--c:' + d[3] + ';--w:' + (52 + (+d[0]) * 6) + '%"><b>第' + d[0] + '密度</b><span>' + d[1] + '</span></button>'; }).join('');
  function show(n) { var d = D[n - 1]; info.innerHTML = '<p class="en">Density ' + d[0] + '</p><h3>第' + d[0] + '密度 ― ' + d[1] + '</h3><p>' + d[2] + '</p>' + (n === 3 ? '<p><b>わたしたち人間は、ここにいるとされます。</b></p>' : ''); box.querySelectorAll('.dn').forEach(function (b) { b.classList.toggle('on', +b.dataset.d === n); b.setAttribute('aria-pressed', +b.dataset.d === n); }); }
  box.addEventListener('click', function (e) { var b = e.target.closest('.dn'); if (b) show(+b.dataset.d); });
  show(3);
})();
