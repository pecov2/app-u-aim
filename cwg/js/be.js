(function () {
  var B = window.BE, $ = function (s) { return document.querySelector(s); };
  $('#bes').innerHTML = B.map(function (b, i) { return '<button type="button" class="pt" data-b="' + i + '">' + b[0] + '</button>'; }).join('');
  function show(i) { var b = B[i]; $('#bev').innerHTML = '<p class="bq">今日のわたしは、<b>' + b[0] + '</b>を生きる。</p><div class="t3"><div><span>思考</span>' + b[1] + '</div><div><span>言葉</span>' + b[2] + '</div><div><span>行動</span>' + b[3] + '</div></div>'; document.querySelectorAll('#bes .pt').forEach(function (x) { x.classList.toggle('on', +x.dataset.b === i); x.setAttribute('aria-pressed', +x.dataset.b === i); }); }
  $('#bes').addEventListener('click', function (e) { var b = e.target.closest('[data-b]'); if (b) show(+b.dataset.b); });
  show(0);
})();
