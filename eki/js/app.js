(function () {
  'use strict';
  var $ = function (s) { return document.querySelector(s); }, T = window.TRI, H = window.HEX, YAO = window.YAO;
  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var ORDER = ['qian', 'dui', 'li', 'zhen', 'xun', 'kan', 'gen', 'kun'];
  var BG = { qian: '#F8E27F', dui: '#CFE1F5', li: '#F8C4A8', zhen: '#DCCFF6', xun: '#C9DCB4', kan: '#DDEBF5', gen: '#F4EBD5', kun: '#F5C2D6' };
  function triOf(lines) { for (var k in T) { var l = T[k][5]; if (l[0] === lines[0] && l[1] === lines[1] && l[2] === lines[2]) return k; } }
  function hexOf(lines) { var lo = triOf(lines.slice(0, 3)), up = triOf(lines.slice(3, 6)); for (var i = 0; i < H.length; i++) if (H[i][3] === up && H[i][4] === lo) return H[i]; }
  function full(h) { var u = T[h[3]], l = T[h[4]]; return h[3] === h[4] ? h[1] + '為' + u[2] : u[2] + l[2] + h[1]; }
  function linesOf(h) { return T[h[4]][5].concat(T[h[3]][5]); }
  function drawMini(lines, chg) { return '<div class="mini">' + lines.map(function (y, i) { var c = chg && chg[i]; return '<div class="ln ' + (y ? 'yang' : 'yin') + (c ? ' chg' : '') + '"' + (c ? ' data-m="' + (y ? '○' : '×') + '"' : '') + '><i></i><i></i></div>'; }).join('') + '</div>'; }
  /* 占う */
  var throws = [];
  function coinsHTML(c, anim) { return c.map(function (v) { return '<div class="coin ' + (v === 3 ? 'omote' : 'ura') + (anim ? ' flip' : '') + '">' + (v === 3 ? '表' : '裏') + '</div>'; }).join(''); }
  function build() {
    var o = ''; for (var i = 0; i < 6; i++) { var t = throws[i]; if (!t) { o += '<div class="ln ph"><i></i></div>'; continue; } var y = t % 2, chg = t === 6 || t === 9; o += '<div class="ln ' + (y ? 'yang' : 'yin') + (chg ? ' chg' : '') + '"' + (chg ? ' data-m="' + (y ? '○' : '×') + '"' : '') + '><i></i><i></i></div>'; }
    $('#build').innerHTML = o;
  }
  var NAMES = { 6: '老陰(変わる陰)', 7: '少陽', 8: '少陰', 9: '老陽(変わる陽)' };
  function toss(anim) {
    if (throws.length >= 6) return;
    var c = [0, 0, 0].map(function () { return Math.random() < .5 ? 3 : 2; }), s = c[0] + c[1] + c[2];
    throws.push(s); $('#coins').innerHTML = coinsHTML(c, anim); build();
    $('#msg').textContent = throws.length + '回目: 合計' + s + ' → ' + NAMES[s] + (throws.length < 6 ? '(下から' + throws.length + '本目)' : '');
    $('#one').textContent = throws.length < 6 ? 'コインをなげる(' + (throws.length + 1) + '/6)' : '卦ができました';
    $('#one').disabled = throws.length >= 6; $('#all').hidden = throws.length >= 6; $('#reset').hidden = throws.length < 6;
    if (throws.length === 6) setTimeout(result, 500);
  }
  function reset() { throws = []; $('#coins').innerHTML = coinsHTML([3, 2, 3]); build(); $('#msg').textContent = ''; $('#one').disabled = false; $('#one').textContent = 'コインをなげる(1/6)'; $('#all').hidden = false; $('#reset').hidden = true; $('#res').hidden = true; }
  $('#one').onclick = function () { toss(true); };
  $('#all').onclick = function () { var n = 6 - throws.length, k = 0; (function go() { toss(true); if (++k < n) setTimeout(go, 280); })(); };
  $('#reset').onclick = reset;
  $('#qform').onsubmit = function (e) { e.preventDefault(); };
  function card(h, label, en, lines, chg) {
    return '<div class="hx" style="--bg:' + BG[h[3]] + '">' + drawMini(lines, chg) + '<div><p class="k"><span class="en">' + en + '</span>' + label + '</p><h2>' + h[1] + '<small>' + h[2] + '・第' + h[0] + '卦</small></h2><p class="full">' + full(h) + '(上:' + T[h[3]][2] + '・下:' + T[h[4]][2] + ')</p><span class="kw">' + h[5] + '</span><p>' + h[6] + '</p><p class="adv">' + h[7] + '</p></div></div>';
  }
  function result() {
    var lines = throws.map(function (t) { return t % 2; }), chg = throws.map(function (t) { return t === 6 || t === 9; });
    var hon = hexOf(lines), nc = chg.filter(Boolean).length, q = $('#q').value.trim(), html = '';
    var to = nc ? hexOf(lines.map(function (y, i) { return chg[i] ? 1 - y : y; })) : null;
    html += q ? '<p class="note">問い: 「' + esc(q) + '」</p>' : '';
    html += '<div class="pair">' + card(hon, '本卦(いまの状況)', 'Present', lines, chg) + (to ? card(to, '之卦(これからの流れ)', 'Future', linesOf(to)) : '<div class="guide"><h3>変爻なし</h3><p>変わる線(変爻)が出なかったので、本卦そのものが答えです。状況はしばらく今のまま続きそうです。本卦の言葉をじっくり味わってみてください。</p></div>') + '</div>';
    var g = '<div class="guide"><h3>読み方のヒント</h3>';
    if (nc === 0) g += '<p>本卦の意味とアドバイスを、問いにあてはめて読んでみてください。</p>';
    else {
      g += '<p>変爻(○は陽から陰へ、×は陰から陽へ変わる線)が<b>' + nc + '本</b>出ました。</p><ul>' + chg.map(function (c, i) { return c ? '<li>' + YAO[i] + '</li>' : ''; }).join('') + '</ul>';
      g += nc === 1 ? '<p>変爻が1本のときは、その爻の位置が、いちばん大切なポイントを示すと読みます。本卦をいまの状況、之卦をこれからの流れとして見てください。</p>' : nc >= 4 ? '<p>変爻が多いときは、大きな変化のさなかです。之卦のほうを中心に読む考え方もあります。</p>' : '<p>本卦をいまの状況、之卦をこれからの流れとして、両方をあわせて読んでみてください。</p>';
    }
    g += '<p class="small">易は「どうなるか」を決めつけるものではなく、「どう向きあうか」を考えるためのヒントです。</p></div>';
    $('#res').innerHTML = html + g; $('#res').hidden = false; $('#res').scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
  reset();
  /* 八卦 */
  $('#tris').innerHTML = ORDER.map(function (k) { var t = T[k]; return '<div class="tr" style="background:' + BG[k] + '">' + drawMini(t[5]) + '<b>' + t[0] + '</b><small>' + t[1] + '・' + t[2] + '</small><small>' + t[3] + '</small><small>' + t[4] + '</small></div>'; }).join('');
  /* 64卦 */
  var o = '<div class="hd">下＼上</div>' + ORDER.map(function (k) { return '<div class="hd">' + T[k][0] + '<br>' + T[k][2] + '</div>'; }).join('');
  ORDER.forEach(function (lo) { o += '<div class="hd">' + T[lo][0] + '<br>' + T[lo][2] + '</div>'; ORDER.forEach(function (up) { var h = H.filter(function (x) { return x[3] === up && x[4] === lo; })[0]; o += '<button data-n="' + h[0] + '"><b>' + h[1] + '</b><small>' + h[0] + '</small></button>'; }); });
  $('#h64').innerHTML = o;
  $('#h64').onclick = function (e) { var b = e.target.closest('button'); if (!b) return; var h = H[+b.dataset.n - 1]; [].forEach.call(document.querySelectorAll('#h64 button'), function (x) { x.classList.toggle('on', x === b); }); $('#hinfo').innerHTML = card(h, '六十四卦', 'Hexagram', linesOf(h)); $('#hinfo').hidden = false; $('#hinfo').scrollIntoView({ behavior: 'smooth', block: 'nearest' }); };
})();
