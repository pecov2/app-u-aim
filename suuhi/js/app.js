(function () {
  'use strict';
  var M = {
    1: ['リーダー', '独立心と行動力。自分の道を切りひらく開拓者。'], 2: ['調和', '協調性と繊細さ。人と人をつなぐ、おだやかな支え役。'],
    3: ['創造', '明るさと表現力。楽しさを生みだすムードメーカー。'], 4: ['安定', '誠実さと努力。土台を築く、まじめな実務家。'],
    5: ['自由', '好奇心と変化。新しい経験を求める冒険家。'], 6: ['愛情', '責任感と思いやり。家族や仲間を守る奉仕の人。'],
    7: ['探究', '分析力と内省。真理を追いもとめる思索家。'], 8: ['達成', '実行力と影響力。成果と豊かさを手にする実力者。'],
    9: ['博愛', '包容力と理想。広い視野で人を受けいれる賢者。'], 11: ['直感', '鋭いひらめきと感受性。人を照らすメッセンジャー。'],
    22: ['実現', '大きな理想を形にする力。スケールの大きな建設者。'], 33: ['無償の愛', '深い慈愛と癒し。見返りを求めず与えるヒーラー。']
  };
  var COL = { lp: '#E5502E', de: '#3C64C8', so: '#D985A5', pe: '#78966B' }, BG = { lp: '#F8C4A8', de: '#CFE1F5', so: '#F5C2D6', pe: '#C9DCB4', bd: '#F8E27F', mt: '#DCCFF6', py: '#FBF1CC' };
  var $ = function (id) { return document.getElementById(id); };
  var esc = function (s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var val = function (ch) { return (ch.charCodeAt(0) - 65) % 9 + 1; };
  var VOW = 'AEIOU';
  var dsum = function (n) { return String(n).split('').reduce(function (a, b) { return a + +b; }, 0); };
  function red(n, keep) { keep = keep || [11, 22, 33]; var p = [n]; while (n > 9 && keep.indexOf(n) < 0) { n = dsum(n); p.push(n); } return { v: n, p: p }; }
  var root = function (v) { return v > 9 ? dsum(v) : v; };

  $('chart').innerHTML = [1, 2, 3, 4, 5, 6, 7, 8, 9].map(function (n) { return '<div class="h">' + n + '</div>'; }).join('') +
    [0, 1, 2].map(function (r) { return [1, 2, 3, 4, 5, 6, 7, 8, 9].map(function (n) { var c = 65 + r * 9 + n - 1; return '<div>' + (c <= 90 ? String.fromCharCode(c) : '') + '</div>'; }).join(''); }).join('');
  $('tb').innerHTML = Object.keys(M).map(function (k) { return '<div><span class="n">' + k + '</span><b>' + M[k][0] + '</b><p>' + M[k][1] + '</p></div>'; }).join('');

  function nameNum(name, filter) {
    var ls = name.split('').filter(filter); if (!ls.length) return null;
    var parts = ls.map(val), tot = parts.reduce(function (a, b) { return a + b; }, 0), r = red(tot);
    return { v: r.v, how: ls.join('') + ' → ' + parts.join('+') + ' = ' + r.p.join(' → ') };
  }
  function ext(a, b) { for (var k in b) a[k] = b[k]; return a; }
  function calc(dob, name) {
    var ymd = dob.split('-').map(Number), y = ymd[0], m = ymd[1], d = ymd[2];
    var digs = (String(y) + ('0' + m).slice(-2) + ('0' + d).slice(-2)).split('');
    var s = digs.reduce(function (a, b) { return a + +b; }, 0), lp = red(s), out = {};
    out.lp = { t: 'ライフパスナンバー', sub: '人生の使命と本質', v: lp.v, how: digs.join('+') + ' = ' + lp.p.join(' → ') };
    var bd = red(d, [11, 22]); out.bd = { t: '誕生数', sub: '生まれ持った才能', v: bd.v, how: d + '日 → ' + bd.p.join(' → ') };
    var cy = new Date().getFullYear(), py = red(dsum(m) + dsum(d) + dsum(cy), []);
    out.py = { t: 'パーソナルイヤー(' + cy + '年)', sub: '今年のテーマ', v: py.v, how: m + '月' + d + '日 + ' + cy + '年 → ' + dsum(m) + '+' + dsum(d) + '+' + dsum(cy) + ' = ' + py.p.join(' → ') };
    if (name) {
      out.de = ext({ t: 'ディスティニーナンバー', sub: '社会での役割' }, nameNum(name, function () { return true; }));
      var so = nameNum(name, function (c) { return VOW.indexOf(c) >= 0; }); if (so) out.so = ext({ t: 'ソウルナンバー', sub: '心の奥の願い' }, so);
      var pe = nameNum(name, function (c) { return VOW.indexOf(c) < 0; }); if (pe) out.pe = ext({ t: 'パーソナリティナンバー', sub: 'まわりから見た印象' }, pe);
      var mt = red(lp.v + out.de.v); out.mt = { t: 'マチュリティナンバー', sub: '人生の後半に開花するもの', v: mt.v, how: 'ライフパス ' + lp.v + ' + ディスティニー ' + out.de.v + ' = ' + mt.p.join(' → ') };
    }
    return out;
  }
  function wheel(o) {
    var R = 148, pt = function (n) { var a = -Math.PI / 2 + (n - 1) * 2 * Math.PI / 9; return [200 + R * Math.cos(a), 200 + R * Math.sin(a)]; };
    var s = '<path d="M200 14C306 10 390 92 386 200S306 392 200 386 12 306 16 200 94 18 200 14Z" fill="#F6F3EE" stroke="#2A2321" stroke-width="4"/>' +
      '<circle cx="200" cy="200" r="' + R + '" fill="none" stroke="#2A2321" stroke-width="2" stroke-dasharray="2 8" stroke-linecap="round"/><circle cx="200" cy="200" r="92" fill="#fff" stroke="#2A2321" stroke-width="3"/>';
    var keys = ['lp', 'de', 'so', 'pe'].filter(function (k) { return o[k]; }), pts = keys.map(function (k) { return pt(root(o[k].v)); });
    if (pts.length > 1) s += '<polyline points="' + pts.concat([pts[0]]).map(function (p) { return p.join(','); }).join(' ') + '" fill="none" stroke="#2A2321" stroke-width="2.5" stroke-dasharray="6 6" stroke-linejoin="round"/>';
    for (var n = 1; n <= 9; n++) {
      var xy = pt(n), x = xy[0], y = xy[1], hit = keys.filter(function (k) { return root(o[k].v) === n; });
      hit.slice(1).forEach(function (k, i) { s += '<circle cx="' + x + '" cy="' + y + '" r="' + (27 + i * 5) + '" fill="none" stroke="' + COL[k] + '" stroke-width="3"/>'; });
      s += '<circle cx="' + x + '" cy="' + y + '" r="' + (hit.length ? 22 : 17) + '" fill="' + (hit.length ? COL[hit[0]] : '#fff') + '" stroke="#2A2321" stroke-width="3"/>';
      s += '<text x="' + x + '" y="' + (y + 7) + '" text-anchor="middle" font-family="Shrikhand,Georgia,serif" font-size="20" fill="' + (hit.length ? '#fff' : '#2A2321') + '">' + n + '</text>';
    }
    $('wheel').innerHTML = s;
    var nm = { lp: 'ライフパス', de: 'ディスティニー', so: 'ソウル', pe: 'パーソナリティ' };
    $('lg').innerHTML = keys.map(function (k) { return '<span><i style="background:' + COL[k] + '"></i>' + nm[k] + ' ' + o[k].v + '</span>'; }).join('');
  }
  var last = null;
  function render(o) {
    last = o; wheel(o);
    $('lpBig').textContent = o.lp.v; $('lpKw').textContent = M[o.lp.v][0];
    var all = ['lp', 'de', 'so', 'pe', 'bd', 'mt', 'py'].map(function (k) {
      return o[k] ? '<article class="nc" style="--bg:' + BG[k] + '"><span class="num">' + o[k].v + '</span><h3>' + esc(o[k].t) + '</h3><span class="kw">' + M[o[k].v][0] + ' <small>— ' + esc(o[k].sub) + '</small></span><p>' + M[o[k].v][1] + '</p><div class="how">' + esc(o[k].how) + '</div></article>' : '';
    });
    if (!o.de) all.push('<article class="nc off"><span class="num">?</span><h3>名前のナンバー</h3><p>ローマ字で名前を入れると、ディスティニー・ソウル・パーソナリティ・マチュリティも計算されます。</p></article>');
    $('cards').innerHTML = all.join('');
  }
  function run() {
    var dob = $('dob').value, raw = ($('ln').value + $('fn').value).trim(), name = raw.toUpperCase().replace(/[^A-Z]/g, '');
    if (!dob) { $('err').textContent = '生年月日を入れてください。'; return false; }
    if (raw && !name) { $('err').textContent = '名前はローマ字(アルファベット)で入れてください。'; return false; }
    $('err').textContent = ''; render(calc(dob, name));
    try { localStorage.setItem('numer', JSON.stringify({ dob: dob, ln: $('ln').value, fn: $('fn').value })); } catch (e) {}
    return true;
  }
  $('f').addEventListener('submit', function (e) { e.preventDefault(); if (run()) { $('smp').textContent = ''; if (innerWidth < 860) document.querySelector('.discbox').scrollIntoView({ behavior: 'smooth' }); } });
  $('clr').addEventListener('click', function () { ['dob', 'ln', 'fn'].forEach(function (i) { $(i).value = ''; }); $('err').textContent = ''; try { localStorage.removeItem('numer'); } catch (e) {} $('dob').focus(); });
  $('copy').addEventListener('click', function () {
    if (!last) return;
    var t = ['lp', 'de', 'so', 'pe', 'bd', 'mt', 'py'].filter(function (k) { return last[k]; }).map(function (k) { return last[k].t + ': ' + last[k].v + '(' + M[last[k].v][0] + ')'; }).join('\n') + '\n' + location.origin + location.pathname;
    (navigator.clipboard ? navigator.clipboard.writeText(t) : Promise.reject()).then(function () { $('err').textContent = '結果をコピーしました。'; }, function () { $('err').textContent = 'コピーできませんでした。'; });
  });
  var saved = null; try { saved = JSON.parse(localStorage.getItem('numer') || 'null'); } catch (e) {}
  if (saved && saved.dob) { $('dob').value = saved.dob; $('ln').value = saved.ln || ''; $('fn').value = saved.fn || ''; $('smp').textContent = ''; }
  else { $('dob').value = '1990-07-15'; $('ln').value = 'YAMADA'; $('fn').value = 'HANAKO'; }
  run();
})();
