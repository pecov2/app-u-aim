(function () {
  var S = window.SCALE, box = document.getElementById('scale');
  box.innerHTML = S.map(function (s, i) { return '<button type="button" class="sc" data-i="' + i + '" style="--c:' + s[1] + '">' + s[0] + '</button>'; }).join('') + '<p class="sci" id="sci" aria-live="polite"></p>';
  function show(i) { document.getElementById('sci').innerHTML = '<b>' + S[i][0] + '</b> ' + S[i][2]; box.querySelectorAll('.sc').forEach(function (b) { b.classList.toggle('on', +b.dataset.i === i); b.setAttribute('aria-pressed', +b.dataset.i === i); }); }
  box.addEventListener('click', function (e) { var b = e.target.closest('.sc'); if (b) show(+b.dataset.i); });
  show(2);
})();
