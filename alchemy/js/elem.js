(function () {
  var E = window.ELEM, N = { fire: '火', air: '風', water: '水', earth: '地' }, info = document.getElementById('einfo');
  function show(k) { info.innerHTML = '<p class="en">' + { fire: 'Fire', air: 'Air', water: 'Water', earth: 'Earth' }[k] + '</p><h3>' + N[k] + 'の元素</h3><p>' + E[k] + '</p><p>中央の「第五元素(エーテル)」は、天体をつくる完全な元素とされ、「クインテッセンス(真髄)」という言葉の語源になりました。</p>'; document.querySelectorAll('.el').forEach(function (g) { g.style.opacity = g.dataset.e === k ? 1 : .6; g.setAttribute('aria-pressed', g.dataset.e === k); }); }
  document.addEventListener('click', function (e) { var g = e.target.closest('.el'); if (g) show(g.dataset.e); });
  document.addEventListener('keydown', function (e) { var g = e.target.closest && e.target.closest('.el'); if (g && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); show(g.dataset.e); } });
  show('fire');
})();
