(function () {
  var P = window.PATHS, $ = function (s) { return document.querySelector(s); };
  $('#paths').innerHTML = P.map(function (p, i) { return '<button class="pb" type="button" data-p="' + i + '" style="--c:' + p[2] + '"><b>' + p[1] + '</b><span>' + p[0] + '</span></button>'; }).join('');
  function show(i) { var p = P[i]; $('#pinfo').innerHTML = '<p class="en">' + p[0] + '</p><h3>' + p[1] + '</h3><p>' + p[3] + '</p><p class="try"><b>今日できること</b>' + p[4] + '</p>'; document.querySelectorAll('.pb').forEach(function (b) { b.classList.toggle('on', +b.dataset.p === i); b.setAttribute('aria-pressed', +b.dataset.p === i); }); }
  $('#paths').addEventListener('click', function (e) { var b = e.target.closest('[data-p]'); if (b) show(+b.dataset.p); });
  show(0);
})();
