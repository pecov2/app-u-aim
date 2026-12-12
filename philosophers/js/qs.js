(function () {
  var Q = window.QS, $ = function (s) { return document.querySelector(s); }, BY = {};
  (window.ZK.cards || []).forEach(function (c) { BY[c[0]] = c; });
  $('#qbtns').innerHTML = Q.map(function (q, i) { return '<button class="qb" type="button" data-q="' + i + '"><span>Q' + (i + 1) + '</span>' + q[0] + '</button>'; }).join('');
  function show(i) { var q = Q[i]; $('#qans').innerHTML = '<h3>' + q[0] + '</h3><p>' + q[1] + '</p><p class="zr">この問いを考えた哲学者:' + q[2].map(function (id) { return BY[id] ? '<button class="lk" data-z="' + id + '">' + BY[id][1] + '</button>' : ''; }).join('') + '</p>'; document.querySelectorAll('.qb').forEach(function (b) { b.classList.toggle('on', +b.dataset.q === i); b.setAttribute('aria-pressed', +b.dataset.q === i); }); }
  $('#qbtns').addEventListener('click', function (e) { var b = e.target.closest('[data-q]'); if (b) show(+b.dataset.q); });
  show(2);
})();
