(function () {
  var SYM = ['○', '+', '〰', '□', '☆'], N = 25, i = 0, hit = 0, deck = [], $ = function (s) { return document.querySelector(s); };
  function C(n, k) { var r = 1; for (var j = 1; j <= k; j++) r = r * (n - k + j) / j; return r; }
  function pAtLeast(k) { var s = 0; for (var j = k; j <= N; j++) s += C(N, j) * Math.pow(.2, j) * Math.pow(.8, N - j); return s; }
  function start() { deck = []; for (var a = 0; a < 5; a++) for (var b = 0; b < 5; b++) deck.push(a); for (var k = deck.length - 1; k > 0; k--) { var j = Math.floor(Math.random() * (k + 1)); var t = deck[k]; deck[k] = deck[j]; deck[j] = t; } i = 0; hit = 0; draw(); }
  function draw() {
    if (i >= N) { var p = pAtLeast(hit); $('#zg').innerHTML = '<div class="zr"><p class="big">' + N + '枚中 <b>' + hit + '</b> 枚 正解</p><p>でたらめに答えた場合の平均は <b>5枚</b>。<br>偶然で ' + hit + ' 枚以上当たる確率は <b>' + (p * 100).toFixed(1) + '%</b> です。</p><p class="note">' + (p < .01 ? 'とても珍しい結果です。でも、もう一度やると、ふつうの成績にもどることがほとんどです(平均への回帰)。' : p < .1 ? '少し珍しい結果ですが、偶然でも十分に起こりうる範囲です。' : '偶然の範囲の結果です。超心理学の実験では、何千回もの試行で、偶然からのずれを調べます。') + '</p><button type="button" class="btn" id="zre">もう一度</button></div>'; $('#zre').onclick = start; return; }
    $('#zg').innerHTML = '<p class="zp">' + (i + 1) + ' / ' + N + ' 枚目　(正解 ' + hit + ')</p><div class="zcard" aria-hidden="true">?</div><p>伏せられたカードの記号は?</p><div class="zbtns">' + SYM.map(function (s, k) { return '<button type="button" class="zb" data-k="' + k + '" aria-label="' + ['丸', 'プラス', '波線', '四角', '星'][k] + '">' + s + '</button>'; }).join('') + '</div><p class="zfb" aria-live="polite"></p>';
  }
  $('#zg').addEventListener('click', function (e) {
    var b = e.target.closest('.zb'); if (!b || b.disabled) return; var ok = +b.dataset.k === deck[i]; if (ok) hit++;
    document.querySelectorAll('.zb').forEach(function (x) { x.disabled = true; }); document.querySelector('.zcard').textContent = SYM[deck[i]]; document.querySelector('.zcard').classList.add(ok ? 'ok' : 'ng');
    document.querySelector('.zfb').textContent = ok ? '当たり!' : 'はずれ'; i++; setTimeout(draw, 700);
  });
  start();
})();
