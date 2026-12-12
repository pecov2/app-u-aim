(function () {
  'use strict';
  var STONES = window.STONES, CATS = window.CATS, COLORS = window.COLORS, KEY = 'uaim_stone_v1';
  var byId = {}; STONES.forEach(function (s) { byId[s.id] = s; });
  var $ = function (s) { return document.querySelector(s); };
  var CAT_LONG = { love: '恋愛運', money: '金運', work: '仕事運', health: '健康運', heal: '癒し', protect: '厄除け', human: '人間関係', intuition: '直感力', study: '学業運' };

  /* ---------- 保存 ---------- */
  function load() {
    try { var s = JSON.parse(localStorage.getItem(KEY)); if (s && s.cur) return s; } catch (e) {}
    return { cur: { beads: ['crystal', 'amethyst', 'crystal', 'rose'], mm: 8, wrist: 15 }, saved: [] };
  }
  var st = load();
  function save() { try { localStorage.setItem(KEY, JSON.stringify(st)); } catch (e) {} }
  var cur = st.cur;
  cur.beads = cur.beads.filter(function (id) { return byId[id]; });

  // 共有リンク (#b=石,石&mm=8&w=15)
  (function readHash() {
    var h = location.hash.slice(1); if (!h) return;
    var p = {}; h.split('&').forEach(function (kv) { var a = kv.split('='); p[a[0]] = decodeURIComponent(a[1] || ''); });
    if (p.b) {
      var b = p.b.split(',').filter(function (id) { return byId[id]; });
      if (b.length) { cur.beads = b; cur.mm = [6, 8, 10, 12].indexOf(+p.mm) >= 0 ? +p.mm : 8; cur.wrist = Math.min(20, Math.max(12, +p.w || 15)); }
    }
    history.replaceState(null, '', location.pathname + location.search);
  })();

  /* ---------- 玉の描き方 ---------- */
  function seed(str, i) { var h = 2166136261; str = str + ':' + i; for (var k = 0; k < str.length; k++) { h ^= str.charCodeAt(k); h = Math.imul(h, 16777619); } return function () { h = Math.imul(h ^ (h >>> 15), 2246822507); h = Math.imul(h ^ (h >>> 13), 3266489909); return ((h ^= h >>> 16) >>> 0) / 4294967296; }; }
  function defs() {
    return '<defs><clipPath id="uc"><circle r="1"/></clipPath>' + STONES.map(function (s) {
      return '<radialGradient id="g-' + s.id + '" cx="35%" cy="30%" r="80%"><stop offset="0" stop-color="' + s.c[1] + '"/><stop offset=".55" stop-color="' + s.c[0] + '"/><stop offset="1" stop-color="' + s.c[2] + '"/></radialGradient>';
    }).join('') + '</defs>';
  }
  function bead(id, cx, cy, r, i, cls) {
    var s = byId[id], R = seed(id, i || 0), pat = '';
    if (s.pat === 'stripe') {
      for (var k = 0; k < 4; k++) {
        var y = -0.8 + k * 0.5 + R() * 0.25, bend = 0.15 + R() * 0.3;
        pat += '<path d="M-1.1 ' + y.toFixed(2) + 'Q0 ' + (y + bend).toFixed(2) + ' 1.1 ' + (y - 0.05).toFixed(2) + '" stroke="' + (k % 2 ? s.c[2] : s.c[1]) + '" stroke-width="' + (0.06 + R() * 0.1).toFixed(2) + '" fill="none" opacity=".7"/>';
      }
    } else if (s.pat === 'speck') {
      var dot = id === 'lapis' ? '#d9bf6a' : (id === 'bloodst' ? '#a8322c' : s.c[1]);
      for (var d = 0; d < 7; d++) pat += '<circle cx="' + (R() * 1.6 - 0.8).toFixed(2) + '" cy="' + (R() * 1.6 - 0.8).toFixed(2) + '" r="' + (0.04 + R() * 0.08).toFixed(2) + '" fill="' + (d % 3 ? dot : s.c[2]) + '" opacity=".75"/>';
    } else if (s.pat === 'sheen') {
      var sh = id === 'labra' ? '#7fd3ff' : id === 'opal' ? '#ffd1f0' : '#d6e6ff';
      pat += '<ellipse rx="1" ry=".32" fill="' + sh + '" opacity=".55" transform="rotate(' + (-40 + R() * 80).toFixed(0) + ')"/>';
      if (id === 'opal') pat += '<ellipse cx=".2" cy=".3" rx=".6" ry=".2" fill="#b9f0d8" opacity=".6"/>';
    }
    // 外側の g に class を、内側の g に位置の transform をつける(CSS の :hover の transform が位置を上書きしないように)
    return (cls ? '<g class="' + cls + '" data-i="' + (i == null ? '' : i) + '" role="button" tabindex="0" aria-label="' + s.n + 'を外す">' : '') + '<g transform="translate(' + cx.toFixed(2) + ' ' + cy.toFixed(2) + ') scale(' + r.toFixed(2) + ')">' +
      '<circle r="1" fill="url(#g-' + id + ')"/>' + (pat ? '<g clip-path="url(#uc)">' + pat + '</g>' : '') +
      (s.clear ? '<circle r=".62" cx=".12" cy=".18" fill="#fff" opacity=".14"/>' : '') +
      '<ellipse cx="-.36" cy="-.42" rx=".3" ry=".17" fill="#fff" opacity="' + (s.clear ? '.75' : '.5') + '" transform="rotate(-35 -.36 -.42)"/>' +
      '<circle r=".985" fill="none" stroke="#000" stroke-opacity=".14" stroke-width=".04"/></g>' + (cls ? '</g>' : '');
  }
  function chip(id, size) { return '<svg viewBox="-1.1 -1.1 2.2 2.2" aria-hidden="true">' + bead(id, 0, 0, 1, 0) + '</svg>'; }
  // 全SVGで共有するグラデーション(display:none の中に置くと描かれないブラウザがあるため、見えない別SVGに置く)
  var sprite = document.createElement('div');
  sprite.innerHTML = '<svg width="0" height="0" style="position:absolute" aria-hidden="true">' + defs() + '</svg>';
  document.body.insertBefore(sprite.firstChild, document.body.firstChild);

  /* ---------- ブレスレット ---------- */
  function slots() { return Math.max(8, Math.round((cur.wrist + 1.5) * 10 / cur.mm)); }
  function ringSVG(n, beads, interactive) {
    var R = 150, r = R * Math.sin(Math.PI / n) * 0.97, out = '<circle cx="200" cy="200" r="' + R + '" fill="none" stroke="#a996d8" stroke-width="1.5"/>';
    for (var i = 0; i < n; i++) {
      var a = -Math.PI / 2 + i * 2 * Math.PI / n, x = 200 + R * Math.cos(a), y = 200 + R * Math.sin(a);
      out += beads[i] ? bead(beads[i], x, y, r, i, interactive ? 'bead' : '')
        : '<circle cx="' + x.toFixed(1) + '" cy="' + y.toFixed(1) + '" r="' + (r * 0.9).toFixed(1) + '" fill="#ffffff" fill-opacity=".55" stroke="#a996d8" stroke-dasharray="3 4"/>';
    }
    return out;
  }
  function msg(t) { $('#msg').textContent = t; clearTimeout(msg.t); msg.t = setTimeout(function () { $('#msg').textContent = ''; }, 3500); }
  function renderRing() {
    var n = slots();
    $('#ring').innerHTML = ringSVG(n, cur.beads, true);
    $('#wristv').textContent = cur.wrist.toFixed(1) + 'cm';
    $('#wrist').value = cur.wrist;
    document.querySelectorAll('#mm button').forEach(function (b) { b.classList.toggle('on', +b.dataset.mm === cur.mm); });
    $('#count').textContent = '内周 約' + (cur.wrist + 1.5).toFixed(1) + 'cm(手首＋1.5cm のゆとり)・' + cur.mm + 'mm 玉で ' + n + ' 粒';
    $('#hint').textContent = cur.beads.length + ' / ' + n + ' 粒' + (cur.beads.length ? '　玉をタップすると外せます' : '　右の石をタップして並べましょう');
    $('#fill').disabled = !cur.beads.length || cur.beads.length >= n;
    $('#undo').disabled = $('#clear').disabled = $('#shuffle').disabled = !cur.beads.length;
    renderSummary(); save();
  }
  function setSize() {
    var n = slots();
    if (cur.beads.length > n) { cur.beads = cur.beads.slice(0, n); msg('玉の数が減ったので、最後の方の石を外しました。'); }
  }
  function add(id) {
    var n = slots();
    if (cur.beads.length >= n) { msg('いっぱいです。玉をタップして外してから追加してください。'); return; }
    cur.beads.push(id); renderRing();
  }
  $('#ring').addEventListener('click', function (e) {
    var g = e.target.closest('.bead'); if (!g) return;
    var i = +g.dataset.i, nm = byId[cur.beads[i]].n;
    cur.beads.splice(i, 1); renderRing(); msg(nm + 'を外しました。');
  });
  $('#ring').addEventListener('keydown', function (e) { var g = e.target.closest && e.target.closest('.bead'); if (g && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); g.dispatchEvent(new MouseEvent('click', { bubbles: true })); } });
  $('#wrist').oninput = function () { cur.wrist = +this.value; setSize(); renderRing(); };
  $('#mm').onclick = function (e) { var b = e.target.closest('button'); if (!b) return; cur.mm = +b.dataset.mm; setSize(); renderRing(); };
  $('#fill').onclick = function () { var n = slots(), base = cur.beads.slice(), i = 0; while (cur.beads.length < n) cur.beads.push(base[i++ % base.length]); renderRing(); };
  $('#shuffle').onclick = function () { var a = cur.beads; for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } renderRing(); };
  $('#undo').onclick = function () { cur.beads.pop(); renderRing(); };
  $('#clear').onclick = function () { cur.beads = []; renderRing(); };

  /* ---------- 意味のまとめ ---------- */
  function tally(beads) {
    var cnt = {}, cats = {};
    beads.forEach(function (id) { cnt[id] = (cnt[id] || 0) + 1; byId[id].cat.forEach(function (c, k) { cats[c] = (cats[c] || 0) + (k === 0 ? 1.5 : 1); }); });
    var cs = Object.keys(cats).sort(function (a, b) { return cats[b] - cats[a]; });
    return { cnt: cnt, cats: cats, order: cs };
  }
  function theme(t) {
    if (!t.order.length) return '';
    if (t.order.length === 1) return CAT_LONG[t.order[0]] + 'のお守りブレスレット';
    return CAT_LONG[t.order[0]] + 'と' + CAT_LONG[t.order[1]] + 'のお守りブレスレット';
  }
  function renderSummary() {
    var box = $('#summary');
    if (!cur.beads.length) { box.innerHTML = '<p class="small">石を並べると、ここに組み合わせの意味が出ます。</p>'; return; }
    var t = tally(cur.beads), max = t.cats[t.order[0]];
    var ids = Object.keys(t.cnt).sort(function (a, b) { return t.cnt[b] - t.cnt[a]; });
    box.innerHTML = '<p class="theme">' + theme(t) + '</p><div class="bars">' + t.order.slice(0, 5).map(function (c) {
      return '<div><span>' + CATS[c] + '</span><span><i style="width:' + Math.round(t.cats[c] / max * 100) + '%"></i></span><span>' + Math.round(t.cats[c] / max * 100) + '</span></div>';
    }).join('') + '</div><ul>' + ids.map(function (id) {
      var s = byId[id];
      return '<li>' + chip(id) + '<span><b>' + s.n + '</b> ×' + t.cnt[id] + '<small>' + s.kw + '</small></span><button data-rm="' + id + '">外す</button></li>';
    }).join('') + '</ul>';
  }
  $('#summary').addEventListener('click', function (e) {
    var id = e.target.dataset && e.target.dataset.rm; if (!id) return;
    cur.beads = cur.beads.filter(function (x) { return x !== id; }); renderRing();
  });

  /* ---------- パレット ---------- */
  var pcat = '';
  function renderPalette() {
    $('#pcat').innerHTML = '<button data-c="" class="' + (pcat ? '' : 'on') + '">すべて</button>' + Object.keys(CATS).map(function (c) {
      return '<button data-c="' + c + '" class="' + (pcat === c ? 'on' : '') + '">' + CATS[c] + '</button>'; }).join('');
    $('#palette').innerHTML = STONES.filter(function (s) { return !pcat || s.cat.indexOf(pcat) >= 0; }).map(function (s) {
      return '<button class="pal" data-id="' + s.id + '" title="' + s.n + '：' + s.kw + '">' + chip(s.id) + '<span>' + s.n + '</span><span class="k">' + s.kw.split('・')[0] + '</span></button>';
    }).join('');
  }
  $('#pcat').onclick = function (e) { var b = e.target.closest('button'); if (!b) return; pcat = b.dataset.c; renderPalette(); };
  $('#palette').onclick = function (e) { var b = e.target.closest('.pal'); if (b) add(b.dataset.id); };

  /* ---------- 保存したデザイン ---------- */
  function renderSaved() {
    var ul = $('#saved');
    if (!st.saved.length) { ul.innerHTML = '<li class="small">まだありません。「デザインを保存」で、この端末に残せます。</li>'; return; }
    ul.innerHTML = st.saved.map(function (d, i) {
      var n = Math.max(8, Math.round((d.wrist + 1.5) * 10 / d.mm));
      return '<li><svg viewBox="0 0 400 400" aria-hidden="true">' + ringSVG(n, d.beads, false) + '</svg><span>' + d.name + '<br><span class="small">' + d.wrist + 'cm・' + d.mm + 'mm・' + d.beads.length + '粒</span></span>' +
        '<button data-load="' + i + '">開く</button><button data-del="' + i + '">削除</button></li>';
    }).join('');
  }
  $('#save').onclick = function () {
    if (!cur.beads.length) { msg('石を並べてから保存してください。'); return; }
    var d = new Date(), t = tally(cur.beads);
    st.saved.unshift({ name: (theme(t) || 'ブレスレット').replace('のお守りブレスレット', '') + '（' + (d.getMonth() + 1) + '/' + d.getDate() + '）', beads: cur.beads.slice(), mm: cur.mm, wrist: cur.wrist });
    st.saved = st.saved.slice(0, 20); save(); renderSaved(); msg('保存しました。この端末のブラウザに残ります。');
  };
  $('#saved').onclick = function (e) {
    var l = e.target.dataset.load, del = e.target.dataset.del;
    if (l != null) { var d = st.saved[+l]; cur.beads = d.beads.slice(); cur.mm = d.mm; cur.wrist = d.wrist; renderRing(); window.scrollTo({ top: 0, behavior: 'smooth' }); msg('「' + d.name + '」を開きました。'); }
    if (del != null) { st.saved.splice(+del, 1); save(); renderSaved(); }
  };

  /* ---------- 共有・画像 ---------- */
  $('#link').onclick = function () {
    if (!cur.beads.length) { msg('石を並べてからコピーしてください。'); return; }
    var url = location.origin + location.pathname + '#b=' + cur.beads.join(',') + '&mm=' + cur.mm + '&w=' + cur.wrist;
    (navigator.clipboard ? navigator.clipboard.writeText(url) : Promise.reject()).then(function () { msg('リンクをコピーしました。開くと同じデザインが表示されます。'); },
      function () { window.prompt('このリンクをコピーしてください', url); });
  };
  $('#png').onclick = function () {
    if (!cur.beads.length) { msg('石を並べてから保存してください。'); return; }
    var t = tally(cur.beads), names = Object.keys(t.cnt).map(function (id) { return byId[id].n; }).join('・');
    var svg = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400" width="1080" height="1080">' + defs() + '<rect width="400" height="400" fill="#EEE7FA"/>' + ringSVG(slots(), cur.beads, false) + '</svg>';
    var img = new Image();
    img.onload = function () {
      var c = document.createElement('canvas'); c.width = 1080; c.height = 1300; var x = c.getContext('2d');
      x.fillStyle = '#fff'; x.fillRect(0, 0, 1080, 1300); x.drawImage(img, 0, 0, 1080, 1080);
      x.fillStyle = '#2A2321'; x.textAlign = 'center';
      x.font = 'bold 52px "Hiragino Sans","Noto Sans JP","Yu Gothic",sans-serif'; x.fillText(theme(t), 540, 1150, 1000);
      x.fillStyle = '#6f6662'; x.font = '34px "Hiragino Sans","Noto Sans JP","Yu Gothic",sans-serif'; x.fillText(names, 540, 1210, 1000);
      x.font = '26px sans-serif'; x.fillText('app.u-aim.com/stone', 540, 1265);
      c.toBlob(function (b) {
        var a = document.createElement('a'); a.href = URL.createObjectURL(b); a.download = 'bracelet.png';
        document.body.appendChild(a); a.click(); a.remove(); setTimeout(function () { URL.revokeObjectURL(a.href); }, 2000);
        msg('画像を保存しました。');
      }, 'image/png');
    };
    img.onerror = function () { msg('画像を作れませんでした。スクリーンショットをご利用ください。'); };
    img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
  };

  /* ---------- 図鑑 ---------- */
  var F = { q: '', cat: '', col: '', month: '' };
  function renderFilters() {
    $('#fcat').innerHTML = '<button data-c="" class="' + (F.cat ? '' : 'on') + '">すべての運</button>' + Object.keys(CATS).map(function (c) { return '<button data-c="' + c + '" class="' + (F.cat === c ? 'on' : '') + '">' + CATS[c] + '</button>'; }).join('');
    $('#fcol').innerHTML = '<button data-c="" class="' + (F.col ? '' : 'on') + '">すべての色</button>' + Object.keys(COLORS).map(function (c) { return '<button data-c="' + c + '" class="' + (F.col === c ? 'on' : '') + '">' + COLORS[c] + '</button>'; }).join('');
  }
  function renderCards() {
    var q = F.q.toLowerCase();
    var list = STONES.filter(function (s) {
      if (F.cat && s.cat.indexOf(F.cat) < 0) return false;
      if (F.col && s.col !== F.col) return false;
      if (F.month && !(s.birth && s.birth.indexOf(+F.month) >= 0)) return false;
      if (q) { var hay = (s.n + s.y + s.en + s.kw + s.m + COLORS[s.col] + s.cat.map(function (c) { return CATS[c] + CAT_LONG[c]; }).join('')).toLowerCase(); if (hay.indexOf(q) < 0) return false; }
      return true;
    });
    $('#bcount').textContent = list.length + ' 種類';
    $('#cards').innerHTML = list.map(function (s) {
      return '<button class="card" data-id="' + s.id + '">' + chip(s.id) + '<span><b>' + s.n + '</b><span class="k">' + s.kw + '</span><span class="tags">' +
        s.cat.map(function (c) { return '<span class="tag">' + CATS[c] + '</span>'; }).join('') + '</span></span></button>';
    }).join('') || '<p class="small">見つかりませんでした。言葉を変えてみてください。</p>';
  }
  $('#q').oninput = function () { F.q = this.value.trim(); renderCards(); };
  $('#fcat').onclick = function (e) { var b = e.target.closest('button'); if (!b) return; F.cat = b.dataset.c; renderFilters(); renderCards(); };
  $('#fcol').onclick = function (e) { var b = e.target.closest('button'); if (!b) return; F.col = b.dataset.c; renderFilters(); renderCards(); };
  $('#fmonth').innerHTML += [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map(function (m) { return '<option value="' + m + '">' + m + '月</option>'; }).join('');
  $('#fmonth').onchange = function () { F.month = this.value; renderCards(); };

  var dlg = $('#dlg');
  function openStone(id) {
    var s = byId[id], soft = parseFloat(s.hard) < 5.5;
    var okng = function (v) { return v ? '<span class="ok">○ できる</span>' : '<span class="ng">× 避ける</span>'; };
    $('#dlgbody').innerHTML = '<div class="dhead">' + chip(id) + '<div><h3 id="dlgt">' + s.n + '</h3><div class="en">' + s.en + '・' + s.y + '</div></div></div>' +
      '<p class="dkw">' + s.kw + '</p><p style="margin:0">' + s.m + '</p><dl class="dl">' +
      '<div><dt>運</dt><dd>' + s.cat.map(function (c) { return CAT_LONG[c]; }).join('・') + '</dd></div>' +
      '<div><dt>色</dt><dd>' + COLORS[s.col] + '</dd></div>' +
      '<div><dt>硬度</dt><dd>' + s.hard + (soft ? '（やわらかめ。ぶつけたり、ほかの硬い石とこすれたりしないよう注意）' : '') + '</dd></div>' +
      (s.birth ? '<div><dt>誕生石</dt><dd>' + s.birth.map(function (m) { return m + '月'; }).join('・') + '</dd></div>' : '') +
      '<div><dt>流水で浄化</dt><dd>' + okng(s.water) + '</dd></div>' +
      '<div><dt>日光で浄化</dt><dd>' + okng(s.sun) + (s.sun ? '' : '（色あせることがあります）') + '</dd></div>' +
      '<div><dt>そのほか</dt><dd>月光浴・セージ・水晶クラスターでの浄化はできます</dd></div></dl>' +
      '<button class="dadd" data-add="' + id + '">この石をブレスレットに入れる</button>';
    if (dlg.showModal) dlg.showModal(); else dlg.setAttribute('open', '');
  }
  $('#cards').onclick = function (e) { var b = e.target.closest('.card'); if (b) openStone(b.dataset.id); };
  $('#dlgx').onclick = function () { dlg.close(); };
  dlg.addEventListener('click', function (e) {
    if (e.target === dlg) dlg.close();
    var id = e.target.dataset && e.target.dataset.add;
    if (id) { dlg.close(); show('make'); add(id); msg(byId[id].n + 'を1粒追加しました。'); window.scrollTo({ top: 0, behavior: 'smooth' }); }
  });

  /* ---------- タブ ---------- */
  function show(v) {
    document.querySelectorAll('.tabs button').forEach(function (b) { b.setAttribute('aria-selected', b.dataset.v === v); });
    $('#v-make').hidden = v !== 'make'; $('#v-book').hidden = v !== 'book';
  }
  document.querySelector('.tabs').onclick = function (e) { var b = e.target.closest('button'); if (b) show(b.dataset.v); };

  renderPalette(); renderFilters(); renderCards(); renderSaved(); renderRing();
})();
