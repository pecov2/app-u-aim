(function () {
  var S = window.STAGE, info = document.getElementById('sinfo');
  function show(k) { info.innerHTML = '<h3>' + S[k][0] + '</h3><p>' + S[k][1] + '</p>'; document.querySelectorAll('.st').forEach(function (g) { g.classList.toggle('on', g.dataset.s === k); g.setAttribute('aria-pressed', g.dataset.s === k); }); }
  document.addEventListener('click', function (e) { var g = e.target.closest('.st'); if (g) show(g.dataset.s); });
  document.addEventListener('keydown', function (e) { var g = e.target.closest && e.target.closest('.st'); if (g && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); show(g.dataset.s); } });
  show('rem');
})();
