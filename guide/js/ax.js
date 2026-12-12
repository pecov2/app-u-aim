document.addEventListener('DOMContentLoaded', function () {
  var A = window.AX, C = window.ZK.cards, $ = function (s) { return document.querySelector(s); };
  $('#axt').innerHTML = A.map(function (a, i) { return '<button type="button" class="pt" data-a="' + i + '">' + a[1] + '</button>'; }).join('');
  function show(i) { var a = A[i]; $('#axv').innerHTML = '<div class="axc" style="--c:' + a[3] + '"><p class="axl">' + a[2] + '</p><div class="axi">' + C.filter(function (c) { return c[3] === a[0]; }).map(function (c) { return '<button type="button" class="axb" data-z="' + c[0] + '">' + window.MZ.icon(c[5], c[4], 50) + '<b>' + c[1] + '</b><small>' + c[6] + '</small></button>'; }).join('') + '</div></div>'; document.querySelectorAll('#axt .pt').forEach(function (b) { b.classList.toggle('on', +b.dataset.a === i); b.setAttribute('aria-pressed', +b.dataset.a === i); }); }
  $('#axt').addEventListener('click', function (e) { var b = e.target.closest('[data-a]'); if (b) show(+b.dataset.a); });
  show(0);
});
