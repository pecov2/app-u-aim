(function () {
  var T = window.TASTE, Q = window.Q, $ = function (s) { return document.querySelector(s); };
  $('#taste').innerHTML = T.map(function (t, i) { return '<button type="button" class="ts" data-i="' + i + '" style="--c:' + t[2] + '"><b>' + t[0] + '</b><small>' + t[1] + '</small></button>'; }).join('');
  function st(i) { var t = T[i]; $('#tinfo').innerHTML = '<h3>' + t[0] + 'の味</h3><p><b>元素</b> ' + t[1] + '</p><p><b>しずめる</b> ' + t[3] + '<br><b>高める</b> ' + t[4] + '</p><p><b>代表的な食べもの</b> ' + t[5] + '</p>'; document.querySelectorAll('.ts').forEach(function (b) { b.classList.toggle('on', +b.dataset.i === i); b.setAttribute('aria-pressed', +b.dataset.i === i); }); }
  $('#taste').addEventListener('click', function (e) { var b = e.target.closest('.ts'); if (b) st(+b.dataset.i); }); st(0);
  $('#quiz').innerHTML = Q.map(function (q, i) { return '<fieldset class="qf"><legend>' + (i + 1) + '. ' + q[0] + '</legend>' + q[1].map(function (a, j) { return '<label><input type="radio" name="q' + i + '" value="' + j + '">' + a + '</label>'; }).join('') + '</fieldset>'; }).join('') + '<button type="button" class="btn" id="qgo">結果を見る</button><div id="qres" aria-live="polite"></div>';
  var N = ['ヴァータ', 'ピッタ', 'カパ'], C = ['#9B6FC4', '#E5502E', '#7FA05B'], ID = ['vata', 'pitta', 'kapha'], ADV = ['温かく、しっとりした食事を。スープや煮込み、ギーを少し。生野菜や冷たい飲みもののとりすぎに気をつけて、毎日同じ時間に食べるのがよいとされます。', '辛すぎるもの、揚げもの、お酒をひかえめに。きゅうりや葉もの野菜、ココナッツ、甘い果物など、体の熱をさますものがよいとされます。', '軽く温かい食事を。しょうがやこしょうなどのスパイス、豆や野菜を中心に。甘いもの、油っこいもの、食べすぎに気をつけるとよいとされます。'];
  $('#qgo').addEventListener('click', function () {
    var s = [0, 0, 0], n = 0; Q.forEach(function (q, i) { var r = document.querySelector('[name=q' + i + ']:checked'); if (r) { s[+r.value]++; n++; } });
    if (n < Q.length) { $('#qres').innerHTML = '<p class="warn">すべての質問に答えてください(' + n + '/' + Q.length + ')</p>'; return; }
    var m = s.indexOf(Math.max.apply(null, s));
    $('#qres').innerHTML = '<div class="qr" style="--c:' + C[m] + '"><p class="small">あなたのいまの傾向</p><h3>' + N[m] + 'タイプ</h3><div class="bars">' + s.map(function (v, i) { return '<div><span>' + N[i] + '</span><i style="width:' + (v / Q.length * 100) + '%;background:' + C[i] + '"></i><b>' + v + '</b></div>'; }).join('') + '</div><p>' + ADV[m] + '</p><button type="button" class="btn sm" data-z="' + ID[m] + '">' + N[m] + 'について読む</button></div>';
  });
})();
