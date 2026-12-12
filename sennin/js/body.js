(function () {
  var B = window.BODY, info = document.getElementById('binfo');
  function show(k) { var b = B[k]; info.innerHTML = '<h3>' + b[0] + '</h3><p class="loc">' + b[1] + '</p><p>' + b[2] + '</p>'; document.querySelectorAll('.bp').forEach(function (g) { g.classList.toggle('on', g.dataset.b === k); g.setAttribute('aria-pressed', g.dataset.b === k); }); document.getElementById('orb').classList.toggle('run', k === 'orbit'); }
  document.addEventListener('click', function (e) { var g = e.target.closest('.bp'); if (g) show(g.dataset.b); });
  document.addEventListener('keydown', function (e) { var g = e.target.closest && e.target.closest('.bp'); if (g && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); show(g.dataset.b); } });
  show('low');
})();
