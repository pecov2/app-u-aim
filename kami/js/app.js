(function () {
  'use strict';
  var $ = function (s) { return document.querySelector(s); }, K = window.KAMI, L = window.LINKS, T = window.TREE;
  var IDS = (window.KAMI_ORDER || []).filter(function (id) { return K[id]; }); Object.keys(K).forEach(function (id) { if (IDS.indexOf(id) < 0) IDS.push(id); });
  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var GROUPS = ['すべて', '造化三神', '神世七代', '国生みの神', '天津神', '国津神', '海と自然の神', '祓いと霊山の神'];
  var grp = 'すべて', cur = null;
  function art(id) { return window.kamiArt(K[id][9], K[id][8]); }
  function chip(id, note, me) { return '<button class="kc' + (me ? ' me' : '') + '" data-id="' + id + '" style="--c:' + K[id][8] + '"><i>' + art(id) + '</i>' + esc(K[id][0]) + (note ? ' <small>' + esc(note) + '</small>' : '') + '</button>'; }
  function rels(id) {
    var r = { par: [], sib: [], sp: [], ch: [], kin: [] };
    L.forEach(function (l) {
      if (l[2] === 'p') { if (l[1] === id) r.par.push([l[0], l[3]]); if (l[0] === id) r.ch.push([l[1], l[3]]); }
      else if (l[2] === 's') { if (l[0] === id) r.sp.push([l[1]]); if (l[1] === id) r.sp.push([l[0]]); }
      else { if (l[0] === id) r.kin.push([l[1], l[3]]); if (l[1] === id) r.kin.push([l[0], l[3]]); }
    });
    var ps = r.par.map(function (p) { return p[0]; }), seen = {};
    L.forEach(function (l) { if (l[2] === 'p' && ps.indexOf(l[0]) >= 0 && l[1] !== id && !seen[l[1]]) { seen[l[1]] = 1; r.sib.push([l[1]]); } });
    // 子は重複を除く
    var u = {}; r.ch = r.ch.filter(function (c) { if (u[c[0]]) return false; u[c[0]] = 1; return true; });
    return r;
  }
  function row(label, list) { return list.length ? '<div class="rrow"><b>' + label + '</b><div class="rlist">' + list.map(function (x) { return chip(x[0], x[1]); }).join('') + '</div></div>' : ''; }
  function show(id, scroll) {
    if (!K[id]) return; cur = id; var k = K[id], r = rels(id);
    $('#detail').innerHTML = '<div class="prof" style="--bg:' + k[8] + '"><div class="av">' + art(id) + '</div><span class="grp">' + esc(k[3]) + '</span><h2>' + esc(k[0]) + '</h2><p class="yomi">' + esc(k[1]) + '</p>' + (k[2] ? '<p class="al">別名: ' + esc(k[2]) + '</p>' : '') +
      '<div class="virt">' + k[4].map(function (v) { return '<span>' + esc(v) + '</span>'; }).join('') + '</div></div>' +
      '<div class="body"><h3><span class="en">Profile</span>どんな神さま？</h3><p>' + esc(k[5]) + '</p><h3><span class="en">Myth</span>神話</h3><p>' + esc(k[6]) + '</p>' +
      '<h3><span class="en">Shrines</span>おまつりする神社</h3><ul>' + k[7].map(function (s) { return '<li>' + esc(s) + '</li>'; }).join('') + '</ul>' +
      '<h3><span class="en">Family</span>家族とゆかりの神さま</h3><div class="rel">' + row('親', r.par) + '<div class="rrow"><b>この神さま</b><div class="rlist">' + chip(id, '', true) + r.sp.map(function (x) { return chip(x[0], '夫婦'); }).join('') + '</div></div>' +
      row('きょうだい', r.sib) + row('子', r.ch) + row('ゆかり', r.kin) + '</div></div>';
    $('#detail').hidden = false;
    [].forEach.call(document.querySelectorAll('.gi'), function (b) { b.classList.toggle('cur', b.dataset.id === id); });
    [].forEach.call(document.querySelectorAll('#tree .nd'), function (g) { g.classList.toggle('cur', g.dataset.id === id); });
    history.replaceState(null, '', '#' + id);
    if (scroll) $('#detail').scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
  document.addEventListener('click', function (e) { var b = e.target.closest('[data-id]'); if (b && !b.closest('#tree')) show(b.dataset.id, true); });
  // 一覧
  function gal() {
    var q = $('#q').value.trim();
    var list = IDS.filter(function (id) { var k = K[id]; return (grp === 'すべて' || k[3].indexOf(grp) >= 0 || (grp === '海と自然の神' && (k[3] === '海の神' || k[3] === '自然の神')) || (grp === '祓いと霊山の神' && ['祓いの神', '白山の神', '熊野の神'].indexOf(k[3]) >= 0)) && (!q || (k[0] + k[1] + k[2] + k[4].join('') + k[7].join('')).indexOf(q) >= 0); });
    $('#gal').innerHTML = list.length ? list.map(function (id) { var k = K[id]; return '<button class="gi' + (id === cur ? ' cur' : '') + '" data-id="' + id + '" style="--c:' + k[8] + '"><span class="ic">' + art(id) + '</span><span><b>' + esc(k[0]) + '</b><small>' + esc(k[2] || k[1]) + '</small></span></button>'; }).join('') : '<p class="note">見つかりませんでした。別の言葉で探してみてください。</p>';
  }
  $('#gch').innerHTML = GROUPS.map(function (g) { return '<button class="chip' + (g === grp ? ' on' : '') + '" data-g="' + g + '">' + g + '</button>'; }).join('');
  $('#gch').onclick = function (e) { var b = e.target.closest('[data-g]'); if (!b) return; grp = b.dataset.g; [].forEach.call(document.querySelectorAll('#gch .chip'), function (c) { c.classList.toggle('on', c === b); }); gal(); };
  $('#q').oninput = gal; $('#srch').onsubmit = function (e) { e.preventDefault(); var f = document.querySelector('.gi'); if (f) show(f.dataset.id, true); };
  gal();
  // 大きな系譜
  var P = {}; T.forEach(function (t) { P[t[0]] = [t[1], t[2]]; });
  var W2 = 64, H2 = 22, s = '';
  function couple(a) { for (var i = 0; i < L.length; i++) { var l = L[i]; if (l[2] === 's' && (l[0] === a || l[1] === a)) { var o = l[0] === a ? l[1] : l[0]; if (P[o] && Math.abs(P[o][1] - P[a][1]) < 5) return o; } } return null; }
  // 夫婦
  L.forEach(function (l) { if (l[2] === 's' && P[l[0]] && P[l[1]] && Math.abs(P[l[0]][1] - P[l[1]][1]) < 5) { var a = P[l[0]], b = P[l[1]], x1 = Math.min(a[0], b[0]) + W2, x2 = Math.max(a[0], b[0]) - W2; s += '<path d="M' + x1 + ' ' + (a[1] - 3) + 'H' + x2 + 'M' + x1 + ' ' + (a[1] + 3) + 'H' + x2 + '" stroke="#2A2321" stroke-width="2.5"/>'; } });
  // 親子(夫婦なら真ん中から)
  var done = {};
  L.forEach(function (l) {
    if (l[2] !== 'p' || !P[l[0]] || !P[l[1]]) return;
    var sp = couple(l[0]), from = P[l[0]], c = P[l[1]];
    if (sp && L.some(function (m) { return m[2] === 'p' && m[0] === sp && m[1] === l[1]; })) { var key = [l[0], sp].sort().join() + l[1]; if (done[key]) return; done[key] = 1; from = [(P[l[0]][0] + P[sp][0]) / 2, P[l[0]][1]]; }
    var my = c[1] - H2 - 18, y0 = from[1] + (from === P[l[0]] ? H2 : 3);
    if (Math.abs(from[0] - c[0]) > 9999) s += '<path d="M' + from[0] + ' ' + y0 + 'C' + from[0] + ' ' + (c[1] - 40) + ' ' + c[0] + ' ' + (y0 + 60) + ' ' + c[0] + ' ' + (c[1] - H2) + '" fill="none" stroke="#2A2321" stroke-width="2"/>';   // 遠い親子はゆるい曲線で
    else s += '<path d="M' + from[0] + ' ' + y0 + 'V' + my + 'H' + c[0] + 'V' + (c[1] - H2) + '" fill="none" stroke="#2A2321" stroke-width="2"/>';
  });
  // ゆかり(系譜にある神どうしだけ、少しだけ)
  [['kagutsuchi', 'takemikazuchi'], ['susanoo', 'okuninushi'], ['kuninotokotachi', 'izanami']].forEach(function (p) {
    var a = P[p[0]], b = P[p[1]], isP = L.some(function (l) { return l[2] === 'p' && l[0] === p[0] && l[1] === p[1]; });
    if (!isP) s += '<path d="M' + a[0] + ' ' + (a[1] + H2) + 'C' + a[0] + ' ' + (b[1] - 40) + ' ' + b[0] + ' ' + (a[1] + 40) + ' ' + b[0] + ' ' + (b[1] - H2) + '" fill="none" stroke="#2A2321" stroke-width="2" stroke-dasharray="4 5"/>';
  });
  T.forEach(function (t) { var k = K[t[0]], x = t[1], y = t[2];
    s += '<g class="nd" data-id="' + t[0] + '" tabindex="0" role="button" aria-label="' + k[0] + '"><rect x="' + (x - W2) + '" y="' + (y - H2) + '" width="' + W2 * 2 + '" height="' + H2 * 2 + '" rx="22" fill="' + k[8] + '" stroke="#2A2321" stroke-width="2.5"/>' +
      '<text x="' + x + '" y="' + (y + (k[0].length > 8 ? 4 : 5)) + '" text-anchor="middle" font-size="' + (k[0].length > 8 ? 11.5 : 13.5) + '" font-weight="900" fill="#2A2321" font-family="Zen Kaku Gothic New,Hiragino Sans,sans-serif">' + k[0] + '</text></g>'; });
  $('#tree').innerHTML = s;
  $('#tree').addEventListener('click', function (e) { var g = e.target.closest('.nd'); if (g) show(g.dataset.id, true); });
  $('#tree').addEventListener('keydown', function (e) { var g = e.target.closest('.nd'); if (g && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); show(g.dataset.id, true); } });
  // 絵: 三貴子
  $('#art').innerHTML = [['amaterasu', 200, 120, 1.5], ['tsukuyomi', 90, 260, 1.1], ['susanoo', 310, 260, 1.1]].map(function (a, i) {
    var r = 60 * a[3]; return '<g class="fl" style="animation-delay:-' + i + 's"><circle cx="' + a[1] + '" cy="' + a[2] + '" r="' + r + '" fill="' + K[a[0]][8] + '" stroke="#2A2321" stroke-width="4"/><g transform="translate(' + (a[1] - r * .8) + ' ' + (a[2] - r * .8) + ') scale(' + (r * 1.6 / 100) + ')">' + art(a[0]).replace(/<\/?svg[^>]*>/g, '') + '</g></g>'; }).join('') +
    '<circle class="tw" cx="40" cy="80" r="5" fill="#F5D66D"/><circle class="tw" cx="360" cy="70" r="6" fill="#F5D66D"/>';
  var h = location.hash.slice(1); if (K[h]) show(h, false);
})();
