(function () {
  'use strict';
  var $ = function (s) { return document.querySelector(s); }, L = window.LUNAR, S = window.SHUKU, MS = window.MONTH_START, REL = window.REL, KEY = 'uaim_sukuyo_v1';
  var ORD = ['栄', '衰', '安', '危', '成', '壊', '友', '親'], COLS = { '命': '#2A2321', '業': '#7B4FA0', '胎': '#7B4FA0', '栄': '#E5502E', '親': '#E5502E', '友': '#E87950', '衰': '#E87950', '安': '#3C64C8', '壊': '#3C64C8', '危': '#78966B', '成': '#78966B' };
  var YC = { '日': '#F8E27F', '月': '#DCCFF6', '火': '#F8C4A8', '水': '#CFE1F5', '木': '#C9DCB4', '金': '#EEF0F4', '土': '#F4EBD5' };
  function lunar(y, m, d) {
    var s = '' + y + ('0' + m).slice(-2) + ('0' + d).slice(-2), r = null;
    for (var i = 0; i < L.length; i++) { if (L[i][0] <= s) r = L[i]; else break; }
    if (!r) return null; var a = r[0], days = Math.round((Date.UTC(y, m - 1, d) - Date.UTC(+a.slice(0, 4), +a.slice(4, 6) - 1, +a.slice(6, 8))) / 864e5) + 1;
    return { m: Math.abs(r[1]), d: days, leap: r[1] < 0 };
  }
  function shuku(y, m, d) { var l = lunar(y, m, d); if (!l) return null; l.s = (MS[l.m] + l.d - 1) % 27; return l; }
  function rel(a, b) { var d = ((b - a) % 27 + 27) % 27, r = d % 9; var name = r === 0 ? ['命', '業', '胎'][d / 9] : ORD[r - 1]; return { name: name, dist: r === 0 ? '' : ['近距離', '中距離', '遠距離'][Math.floor(d / 9)], d: d }; }
  function name(i) { return S[i][0] + '宿'; }
  /* 入力 */
  var yy = $('#yy'), mm = $('#mm'), dd = $('#dd');
  mm.innerHTML = '<option value="">--</option>' + Array.from({ length: 12 }, function (_, i) { return '<option>' + (i + 1) + '</option>'; }).join('');
  function fill() { var m = +mm.value, y = +yy.value || 2000, n = m ? new Date(y, m, 0).getDate() : 31, c = dd.value; dd.innerHTML = '<option value="">--</option>' + Array.from({ length: n }, function (_, i) { return '<option>' + (i + 1) + '</option>'; }).join(''); if (c && +c <= n) dd.value = c; }
  mm.onchange = fill; yy.oninput = fill; fill();
  var opts = S.map(function (s, i) { return '<option value="' + i + '">' + s[0] + '宿(' + s[1] + ')</option>'; }).join('');
  $('#s1').innerHTML = opts; $('#s2').innerHTML = opts;
  var me = null, sel = 0;
  function showMe(y, m, d) {
    var r = shuku(y, m, d); if (!r) return;
    me = r.s; sel = r.s; var s = S[r.s];
    $('#res').innerHTML = '<div class="sk" style="--bg:' + YC[s[2]] + '"><p class="k"><span class="en">Your mansion</span>あなたの本命宿</p><h2>' + s[0] + '宿<small>' + s[1] + 'しゅく</small></h2><div class="tg"><span>' + s[3] + '</span><span>七曜: ' + s[2] + '曜</span></div><p>' + s[4] + '</p></div>' +
      '<div class="how"><h3>計算のしかた</h3><p>' + y + '年' + m + '月' + d + '日は、旧暦で<b>' + (r.leap ? '閏' : '') + r.m + '月' + r.d + '日</b>。</p><p>旧暦' + r.m + '月の1日は「' + S[MS[r.m]][0] + '宿」なので、そこから' + (r.d - 1) + '日すすめて<b>' + s[0] + '宿</b>になります。</p><p class="small">相性は下で調べられます。</p></div>';
    $('#res').hidden = false; $('#s1').value = r.s; ai(); ring();
    $('#res').scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
  $('#form').onsubmit = function (e) {
    e.preventDefault(); var y = +yy.value, m = +mm.value, d = +dd.value;
    if (y < 1920 || y > 2030 || !m || !d) { $('#err').textContent = '1920〜2030年の生年月日を入れてください。'; return; }
    $('#err').textContent = ''; try { localStorage.setItem(KEY, JSON.stringify({ y: y, m: m, d: d })); } catch (er) {}
    showMe(y, m, d);
  };
  /* 相性 */
  function ai() {
    var a = +$('#s1').value, b = +$('#s2').value, r = rel(a, b), back = rel(b, a), t = REL[r.name], bt = REL[back.name];
    $('#aires').style.setProperty('--bg', r.name === '命' ? '#F6F3EE' : '#FBF1CC');
    $('#aires').innerHTML = '<div class="pair"><b>' + S[a][0] + '</b>あなた<span class="rel" style="background:' + COLS[r.name] + '">' + ({ '命': '命', '業': '業胎', '胎': '業胎', '栄': '栄親', '親': '栄親', '友': '友衰', '衰': '友衰', '安': '安壊', '壊': '安壊', '危': '危成', '成': '危成' })[r.name] + '</span>相手<b>' + S[b][0] + '</b></div>' +
      '<p>あなたから見て相手は<b>「' + r.name + '」' + (r.dist ? '(' + r.dist + ')' : '') + '</b>、相手から見てあなたは<b>「' + back.name + '」</b>です。</p><p>' + t[2] + '</p>' + (back.name !== r.name ? '<p class="small">相手から見ると: ' + bt[2] + '</p>' : '');
  }
  $('#s1').onchange = function () { me = +this.value; ai(); ring(); }; $('#s2').onchange = ai;
  $('#d2').onchange = function () { var v = this.value; if (!v) return; var p = v.split('-'), r = shuku(+p[0], +p[1], +p[2]); if (r) { $('#s2').value = r.s; ai(); } };
  /* 27宿の円 */
  function ring() {
    var base = me == null ? +$('#s1').value : me, c = '<circle cx="260" cy="260" r="200" fill="#F6F3EE" stroke="#2A2321" stroke-width="3"/><circle cx="260" cy="260" r="92" fill="#fff" stroke="#2A2321" stroke-width="3"/>';
    for (var i = 0; i < 27; i++) {
      var a = -Math.PI / 2 + i * 2 * Math.PI / 27, x = 260 + 200 * Math.cos(a), y = 260 + 200 * Math.sin(a), r = rel(base, i), on = i === sel;
      var lx = 260 + 140 * Math.cos(a), ly = 260 + 140 * Math.sin(a);
      c += '<text x="' + lx + '" y="' + (ly + 5) + '" text-anchor="middle" font-size="13" font-weight="900" fill="' + COLS[r.name] + '">' + r.name + '</text>';
      c += '<g class="nd" data-i="' + i + '" tabindex="0" role="button" aria-label="' + S[i][0] + '宿"><circle cx="' + x + '" cy="' + y + '" r="' + (on ? 25 : 20) + '" fill="' + (i === base ? '#2A2321' : YC[S[i][2]]) + '" stroke="#2A2321" stroke-width="' + (on ? 4 : 2.5) + '"/><text x="' + x + '" y="' + (y + 7) + '" text-anchor="middle" font-size="' + (on ? 21 : 18) + '" font-weight="900" fill="' + (i === base ? '#fff' : '#2A2321') + '" font-family="Noto Serif JP,Hiragino Mincho ProN,serif">' + S[i][0] + '</text></g>';
    }
    c += '<text x="260" y="254" text-anchor="middle" font-size="44" font-weight="900" fill="#2A2321" font-family="Noto Serif JP,Hiragino Mincho ProN,serif">' + S[base][0] + '</text><text x="260" y="284" text-anchor="middle" font-size="14" font-weight="900" fill="#6f6662">' + (me == null ? '選んだ宿' : 'あなたの宿') + '</text>';
    $('#ring').innerHTML = c;
    var s = S[sel], r2 = rel(base, sel);
    $('#rinfo').innerHTML = '<h3>' + s[0] + '宿<small>' + s[1] + 'しゅく・' + s[2] + '曜</small></h3><p><b>' + s[3] + '</b></p><p>' + s[4] + '</p><p class="small">' + S[base][0] + '宿から見ると「' + r2.name + '」' + (r2.dist ? '(' + r2.dist + ')' : '') + 'の関係。</p>';
  }
  $('#ring').addEventListener('click', function (e) { var g = e.target.closest('.nd'); if (g) { sel = +g.dataset.i; ring(); } });
  $('#ring').addEventListener('keydown', function (e) { var g = e.target.closest('.nd'); if (g && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); sel = +g.dataset.i; ring(); var n = document.querySelector('#ring .nd[data-i="' + sel + '"]'); if (n) n.focus(); } });
  /* 今日の宿 */
  var t = new Date(), tr = shuku(t.getFullYear(), t.getMonth() + 1, t.getDate());
  if (tr) $('#today').textContent = '今日(' + (t.getMonth() + 1) + '/' + t.getDate() + ')は旧暦' + (tr.leap ? '閏' : '') + tr.m + '月' + tr.d + '日、「' + S[tr.s][0] + '宿」の日です。';
  var st = {}; try { st = JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) {}
  if (st.y) { yy.value = st.y; mm.value = st.m; fill(); dd.value = st.d; var r0 = shuku(st.y, st.m, st.d); if (r0) { me = r0.s; sel = r0.s; $('#s1').value = r0.s; } }
  $('#s2').value = (+$('#s1').value + 1) % 27; ai(); ring();
  /* 絵: 月と星々 */
  var o = '<path d="M250 70a90 90 0 1 0 56 160 74 74 0 1 1-56-160Z" fill="#F5D66D" stroke="#2A2321" stroke-width="5"/>';
  for (var i = 0; i < 27; i++) { var a = i / 27 * Math.PI * 2, R = 170, x = 200 + R * Math.cos(a), y = 200 + R * Math.sin(a); o += '<circle class="tw" style="animation-delay:-' + (i % 5) * .4 + 's" cx="' + x.toFixed(0) + '" cy="' + y.toFixed(0) + '" r="' + (i % 3 ? 4 : 7) + '" fill="#F5D66D" stroke="#2A2321" stroke-width="2"/>'; }
  $('#art').innerHTML = '<circle cx="200" cy="200" r="170" fill="none" stroke="#2A2321" stroke-width="2" stroke-dasharray="3 8"/>' + o;
  window.__sukuyo = shuku;
})();
