(function () {
  'use strict';
  var D = window.DREAMS, $ = function (s) { return document.querySelector(s); };
  var BLOBS = ['#DCCFF6', '#F8E27F', '#F5C2D6', '#C9DCB4', '#F8C4A8'];
  var TONE = { good: '吉夢', warn: '注意のサイン', mid: 'ふつうの夢' };
  var CATS = ['すべて'].concat(D.map(function (d) { return d[2]; }).filter(function (c, i, a) { return a.indexOf(c) === i; }));
  var cat = 'すべて';
  function find(q) {
    q = q.trim(); if (!q) return [];
    var exact = D.filter(function (d) { return d[0] === q || d[1] === q; });
    if (exact.length) return exact;
    return D.filter(function (d) { return (d[0] + d[1]).indexOf(q) >= 0 || q.indexOf(d[0]) >= 0; });
  }
  function show(d) {
    var rel = D.filter(function (x) { return x !== d && x[2] === d[2]; }).slice(0, 8);
    $('#hit').innerHTML = '<div class="hc"><p class="kicker">Meaning</p><h2>「' + d[0] + '」の夢</h2><p class="yomi">' + d[1] + '・' + d[2] + '</p>' +
      '<span class="tone ' + d[3] + '">' + TONE[d[3]] + '</span><p class="m">' + d[4] + '</p><p class="h"><b>今日のヒント</b>' + d[5] + '</p>' +
      '<p class="rel">同じ分類の夢: ' + rel.map(function (x) { return '<button class="chip" data-w="' + x[0] + '">' + x[0] + '</button>'; }).join('') + '</p></div>';
    $('#hit').hidden = false;
    try { history.replaceState(null, '', '#' + encodeURIComponent(d[0])); } catch (e) {}
    $('#hit').scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
  function search(q) {
    var r = find(q);
    if (r.length === 1) { show(r[0]); return; }
    $('#hit').hidden = false;
    $('#hit').innerHTML = r.length ? '<div class="hc"><p class="kicker">Results</p><h2>「' + q + '」で見つかった夢</h2><div class="list" style="margin-top:12px">' + r.map(item).join('') + '</div></div>'
      : '<div class="hc"><h2>「' + q.replace(/[<>&"]/g, '') + '」は、まだ辞典にありません</h2><p class="m">ほかの言葉(たとえば「蛇」「海」「追いかけられる」)で探すか、下の一覧から近い夢を選んでみてください。辞典の言葉は、これからも増やしていきます。</p></div>';
    $('#hit').scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
  function item(d, i) { return '<button class="it" data-w="' + d[0] + '" style="--bg:' + BLOBS[(i || 0) % 5] + '"><b>' + d[0] + '</b><span class="tone ' + d[3] + '">' + TONE[d[3]] + '</span><span class="d">' + d[4] + '</span></button>'; }
  function renderList() {
    $('#cats').innerHTML = CATS.map(function (c) { return '<button class="chip' + (c === cat ? ' on' : '') + '" data-c="' + c + '">' + c + '</button>'; }).join('');
    var l = D.filter(function (d) { return cat === 'すべて' || d[2] === cat; });
    $('#count').textContent = l.length + ' 件';
    $('#list').innerHTML = l.map(item).join('');
  }
  $('#form').onsubmit = function (e) { e.preventDefault(); search($('#q').value); };
  document.addEventListener('click', function (e) {
    var b = e.target.closest('[data-w]'); if (b) { var d = D.filter(function (x) { return x[0] === b.dataset.w; })[0]; if (d) show(d); return; }
    var c = e.target.closest('[data-c]'); if (c) { cat = c.dataset.c; renderList(); }
  });
  $('#pop').innerHTML = ['蛇', '歯が抜ける', '追いかけられる', '空を飛ぶ', '元彼・元カノ', '亡くなった人', '猫', '火事'].map(function (w) { return '<button class="chip" data-w="' + w + '">' + w + '</button>'; }).join('');
  // 絵: 眠る月と雲、Zzz
  $('#art').innerHTML = '<g class="fl"><path d="M250 80A120 120 0 1 0 250 320A96 96 0 1 1 250 80Z" fill="#F5D66D" stroke="#2A2321" stroke-width="5"/><path d="M110 196q14 14 28 0M150 196q14 14 28 0" fill="none" stroke="#2A2321" stroke-width="5" stroke-linecap="round"/><circle cx="112" cy="222" r="9" fill="#D985A5"/></g>' +
    '<g class="fl" style="animation-delay:-2s"><path d="M210 300c-30 0-40-34-14-44 4-26 44-30 54-8 22-10 46 8 38 30 22 6 16 40-10 40H210Z" fill="#fff" stroke="#2A2321" stroke-width="4"/></g>' +
    '<text x="290" y="120" font-family="Shrikhand,Georgia,serif" font-size="44" fill="#3C64C8">Z</text><text x="330" y="80" font-family="Shrikhand,Georgia,serif" font-size="32" fill="#3C64C8">z</text><text x="356" y="52" font-family="Shrikhand,Georgia,serif" font-size="22" fill="#3C64C8">z</text>' +
    ['M60 90', 'M340 250', 'M90 330'].map(function (m, i) { var p = m.slice(1).split(' ').map(Number), r = [12, 10, 8][i]; return '<path class="tw" d="M' + p[0] + ' ' + (p[1] - r) + 'Q' + (p[0] + r * .2) + ' ' + (p[1] - r * .2) + ' ' + (p[0] + r) + ' ' + p[1] + 'Q' + (p[0] + r * .2) + ' ' + (p[1] + r * .2) + ' ' + p[0] + ' ' + (p[1] + r) + 'Q' + (p[0] - r * .2) + ' ' + (p[1] + r * .2) + ' ' + (p[0] - r) + ' ' + p[1] + 'Q' + (p[0] - r * .2) + ' ' + (p[1] - r * .2) + ' ' + p[0] + ' ' + (p[1] - r) + 'Z" fill="#F5D66D" stroke="#2A2321" stroke-width="2.5"/>'; }).join('');
  renderList();
  var h = decodeURIComponent(location.hash.slice(1)); if (h) { var d = D.filter(function (x) { return x[0] === h; })[0]; if (d) show(d); }
})();
