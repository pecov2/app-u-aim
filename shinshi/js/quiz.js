(function () {
  var N = 10, $ = function (s) { return document.querySelector(s); }, C = {}, Q, i, score;
  function shuffle(a) { a = a.slice(); for (var k = a.length - 1; k > 0; k--) { var j = Math.floor(Math.random() * (k + 1)), t = a[k]; a[k] = a[j]; a[j] = t; } return a; }
  function label(o, big) { var c = C[o]; return c ? window.MZ.icon(c[5], c[4], big ? 52 : 44) + '<span>' + c[1] + '</span>' : '<span class="qt">' + o + '</span>'; }
  function name(o) { return C[o] ? C[o][1] : o; }
  function reset() { Q = shuffle(window.QZ).slice(0, N).map(function (q) { return [q[0], q[1], shuffle(q[2]), q[3]]; }); i = 0; score = 0; }
  function ask() {
    if (i >= Q.length) {
      var t = score >= 9 ? '神使マスター!神社めぐりの達人です。' : score >= 7 ? 'かなりの物知り。あと少しで満点です。' : score >= 4 ? 'いい調子。図鑑を読むと、もっと答えられます。' : 'むずかしかったですね。図鑑で、ゆかりの話を読んでみてください。';
      $('#qz').innerHTML = '<p class="qn">結果</p><p class="qq">' + N + '問中 ' + score + '問 正解!</p><p>' + t + '</p><div class="qr"><button type="button" class="btn" id="qre">もう一度(問題が入れかわります)</button><a class="pill" href="../quiz/">Myonクイズにも挑戦 →</a></div>';
      $('#qre').onclick = function () { reset(); ask(); };
      return;
    }
    var q = Q[i], pic = q[2].some(function (o) { return C[o]; });
    $('#qz').innerHTML = '<p class="qn">第' + (i + 1) + '問 / ' + N + '</p><p class="qq">' + q[0] + '</p><div class="qo' + (pic ? '' : ' txt') + '">' + q[2].map(function (o) { return '<button type="button" class="qb" data-k="' + o + '">' + label(o) + '</button>'; }).join('') + '</div><div class="qr" aria-live="polite"></div>';
  }
  document.addEventListener('DOMContentLoaded', function () {
    window.ZK.cards.forEach(function (c) { C[c[0]] = c; });
    reset();
    $('#qz').addEventListener('click', function (e) {
      var b = e.target.closest('.qb'); if (!b || b.disabled) return; var q = Q[i], ok = b.dataset.k === q[1];
      if (ok) score++;
      document.querySelectorAll('.qb').forEach(function (x) { x.disabled = true; if (x.dataset.k === q[1]) x.classList.add('ok'); else if (x === b) x.classList.add('ng'); });
      $('.qr').innerHTML = '<p class="qx"><b>' + (ok ? '正解!' : '残念… 正解は「' + name(q[1]) + '」') + '</b>' + q[3] + '</p>' + (C[q[1]] ? '<button type="button" class="lk" data-z="' + q[1] + '">図鑑で見る</button>' : '') + '<button type="button" class="btn sm" id="qnx">' + (i === N - 1 ? '結果を見る' : '次へ') + '</button>';
      $('#qnx').onclick = function () { i++; ask(); $('#qz').scrollIntoView({ block: 'nearest', behavior: 'smooth' }); };
    });
    ask();
  });
})();
