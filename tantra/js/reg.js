(function () {
  var R = window.REG, $ = function (s) { return document.querySelector(s); };
  $('#rtabs').innerHTML = R.map(function (r, i) { return '<button type="button" class="pt" data-r="' + i + '">' + r[1] + '</button>'; }).join('');
  function show(i) { var r = R[i]; $('#rv').innerHTML = '<div class="rc" style="--c:' + r[2] + '"><p class="pair">' + r[3] + '</p><p>' + r[4] + '</p><p class="kw"><b>キーワード</b>' + r[5] + '</p></div>'; document.querySelectorAll('#rtabs .pt').forEach(function (b) { b.classList.toggle('on', +b.dataset.r === i); b.setAttribute('aria-pressed', +b.dataset.r === i); }); }
  $('#rtabs').addEventListener('click', function (e) { var b = e.target.closest('[data-r]'); if (b) show(+b.dataset.r); });
  show(0);
})();
