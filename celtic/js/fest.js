(function () {
  var F = window.FEST, info = document.getElementById('feinfo');
  function show(i) { var f = F[i]; info.innerHTML = '<p class="en">' + f[1] + '</p><h3>' + f[0] + '</h3><p>' + f[2] + '。</p>' + (i === 0 ? '<p>ケルトの暦では、一日が日没から始まるように、一年も「暗い半分」の始まりであるサウィンから始まると考えられました。</p>' : ''); document.querySelectorAll('.fe').forEach(function (g) { g.setAttribute('aria-pressed', +g.dataset.i === i); g.style.opacity = +g.dataset.i === i ? 1 : .75; }); }
  document.addEventListener('click', function (e) { var g = e.target.closest('.fe'); if (g) show(+g.dataset.i); });
  document.addEventListener('keydown', function (e) { var g = e.target.closest && e.target.closest('.fe'); if (g && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); show(+g.dataset.i); } });
  show(0);
})();
