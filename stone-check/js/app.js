(function () {
  'use strict';
  var STONES = window.STONES, CATS = window.CATS, KEY = 'uaim_stonecheck_v1';
  var byId = {}; STONES.forEach(function (s) { byId[s.id] = s; });
  var $ = function (s) { return document.querySelector(s); };
  var LONG = { love: '恋愛', money: '金運', work: '仕事', health: '元気', heal: '癒し', protect: 'お守り', human: '人間関係', intuition: '直感', study: '学び' };
  var BLOBS = ['#DCCFF6', '#F8E27F', '#F5C2D6', '#C9DCB4', '#F8C4A8'];

  /* ---------- 質問(答えごとに、運のカテゴリへの重み) ---------- */
  var QS = [
    { q: 'いま、いちばん気になっていることは？', sub: 'ひとつ選んでください。', opts: [
      { t: '恋愛やパートナーのこと', w: { love: 3, human: 1 } },
      { t: 'お金や仕事の成果', w: { money: 2.5, work: 2 } },
      { t: 'まわりの人との関係', w: { human: 3, heal: 1 } },
      { t: '心の疲れや、なんとなくの不安', w: { heal: 3, protect: 1 } },
      { t: '体の元気や、毎日のやる気', w: { health: 3, work: 1 } },
      { t: '勉強や資格、集中力', w: { study: 3, intuition: 1 } },
      { t: 'よくない流れを断ちきりたい', w: { protect: 3, health: 1 } },
      { t: '自分らしさや、進む道', w: { intuition: 3, work: 1 } }
    ] },
    { q: 'いまの気持ちに近いのは？', sub: 'ひとつ選んでください。', opts: [
      { t: '思いきって前に進みたい', w: { work: 1.5, health: 1.5 } },
      { t: 'まずは落ち着きたい', w: { heal: 2 } },
      { t: '大切なものを守りたい', w: { protect: 2 } },
      { t: '新しい出会いがほしい', w: { love: 1.5, human: 1.5 } },
      { t: 'ひらめきやヒントがほしい', w: { intuition: 2, study: 1 } }
    ] },
    { q: '惹かれる色は？', sub: '直感で選んでOKです。', color: true, opts: [
      { t: 'ピンク', col: 'pink', sw: '#F2C3CF' }, { t: '紫', col: 'purple', sw: '#9B6FC4' },
      { t: '青・水色', col: 'blue', sw: '#5A9BD5' }, { t: '緑', col: 'green', sw: '#4F9E6A' },
      { t: '黄・金', col: 'yellow', sw: '#F2C14E' }, { t: '赤・オレンジ', col: 'red', sw: '#D9622B' },
      { t: '白・透明', col: 'white', sw: '#EEF3F7' }, { t: '黒・茶', col: 'black', sw: '#3a3433' }
    ] },
    { q: '石をいちばん身につけたいのは？', sub: 'ひとつ選んでください。', opts: [
      { t: '仕事や学校のある毎日', w: { work: 1.5, study: 1 } },
      { t: 'ひとりでほっとする時間', w: { heal: 1.5, intuition: .5 } },
      { t: 'デートや特別な日', w: { love: 1.5, human: .5 } },
      { t: 'お守りとして、いつも', w: { protect: 1.5, health: .5 } }
    ] }
  ];
  var COLSET = { pink: ['pink'], purple: ['purple'], blue: ['blue'], green: ['green'], yellow: ['yellow'], red: ['red', 'orange'], white: ['white'], black: ['black', 'brown'] };

  /* ---------- 玉の描き方(パワーストーン図鑑と同じ) ---------- */
  function seed(str, i) { var h = 2166136261; str = str + ':' + i; for (var k = 0; k < str.length; k++) { h ^= str.charCodeAt(k); h = Math.imul(h, 16777619); } return function () { h = Math.imul(h ^ (h >>> 15), 2246822507); h = Math.imul(h ^ (h >>> 13), 3266489909); return ((h ^= h >>> 16) >>> 0) / 4294967296; }; }
  function defs() {
    return '<defs><clipPath id="uc"><circle r="1"/></clipPath>' + STONES.map(function (s) {
      return '<radialGradient id="g-' + s.id + '" cx="35%" cy="30%" r="80%"><stop offset="0" stop-color="' + s.c[1] + '"/><stop offset=".55" stop-color="' + s.c[0] + '"/><stop offset="1" stop-color="' + s.c[2] + '"/></radialGradient>';
    }).join('') + '</defs>';
  }
  function bead(id, cx, cy, r, i) {
    var s = byId[id], R = seed(id, i || 0), pat = '';
    if (s.pat === 'stripe') {
      for (var k = 0; k < 4; k++) { var y = -0.8 + k * 0.5 + R() * 0.25, bend = 0.15 + R() * 0.3; pat += '<path d="M-1.1 ' + y.toFixed(2) + 'Q0 ' + (y + bend).toFixed(2) + ' 1.1 ' + (y - 0.05).toFixed(2) + '" stroke="' + (k % 2 ? s.c[2] : s.c[1]) + '" stroke-width="' + (0.06 + R() * 0.1).toFixed(2) + '" fill="none" opacity=".7"/>'; }
    } else if (s.pat === 'speck') {
      var dot = id === 'lapis' ? '#d9bf6a' : (id === 'bloodst' ? '#a8322c' : s.c[1]);
      for (var d = 0; d < 7; d++) pat += '<circle cx="' + (R() * 1.6 - 0.8).toFixed(2) + '" cy="' + (R() * 1.6 - 0.8).toFixed(2) + '" r="' + (0.04 + R() * 0.08).toFixed(2) + '" fill="' + (d % 3 ? dot : s.c[2]) + '" opacity=".75"/>';
    } else if (s.pat === 'sheen') {
      var sh = id === 'labra' ? '#7fd3ff' : id === 'opal' ? '#ffd1f0' : '#d6e6ff';
      pat += '<ellipse rx="1" ry=".32" fill="' + sh + '" opacity=".55" transform="rotate(' + (-40 + R() * 80).toFixed(0) + ')"/>';
    }
    return '<g transform="translate(' + cx.toFixed(2) + ' ' + cy.toFixed(2) + ') scale(' + r.toFixed(2) + ')"><circle r="1" fill="url(#g-' + id + ')"/>' +
      (pat ? '<g clip-path="url(#uc)">' + pat + '</g>' : '') + (s.clear ? '<circle r=".62" cx=".12" cy=".18" fill="#fff" opacity=".14"/>' : '') +
      '<ellipse cx="-.36" cy="-.42" rx=".3" ry=".17" fill="#fff" opacity="' + (s.clear ? '.75' : '.5') + '" transform="rotate(-35 -.36 -.42)"/>' +
      '<circle r=".985" fill="none" stroke="#2A2321" stroke-opacity=".55" stroke-width=".05"/></g>';
  }
  function one(id) { return '<svg viewBox="-1.15 -1.15 2.3 2.3">' + bead(id, 0, 0, 1, 0) + '</svg>'; }
  var sprite = document.createElement('div');
  sprite.innerHTML = '<svg width="0" height="0" style="position:absolute" aria-hidden="true">' + defs() + '</svg>';
  document.body.insertBefore(sprite.firstChild, document.body.firstChild);

  // はじめの画面の、ゆっくり回る石の輪
  (function () {
    var ids = ['amethyst', 'rose', 'crystal', 'citrine', 'aqua', 'tiger', 'moon', 'aven', 'garnet', 'lapis', 'labra', 'kunzite', 'peridot', 'carnelian'];
    var n = ids.length, R = 140, r = R * Math.sin(Math.PI / n) * .95, o = '<g class="spin">';
    ids.forEach(function (id, i) { var a = -Math.PI / 2 + i * 2 * Math.PI / n; o += bead(id, 200 + R * Math.cos(a), 200 + R * Math.sin(a), r, i); });
    $('#startRing').innerHTML = o + '</g><path d="M200 168Q206 194 232 200Q206 206 200 232Q194 206 168 200Q194 194 200 168Z" fill="#F5D66D" stroke="#2A2321" stroke-width="3" stroke-linejoin="round"/>';
  })();

  /* ---------- 保存 ---------- */
  var st = {}; try { st = JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) {}
  function save() { try { localStorage.setItem(KEY, JSON.stringify(st)); } catch (e) {} }
  if (st.last) { var lp = $('#last'); lp.hidden = false; lp.innerHTML = '前回の結果: <b>' + st.last.map(function (id) { return byId[id] ? byId[id].n : ''; }).join('・') + '</b> <button class="linkbtn" id="showLast">もう一度見る</button>'; }

  /* ---------- 画面 ---------- */
  var ans = [], qi = 0;
  function show(v) {
    ['start', 'q', 'res'].forEach(function (k) { $('#v-' + k).hidden = k !== v; });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
  function ask() {
    var Q = QS[qi];
    $('#qnum').textContent = (qi + 1) + ' / ' + QS.length;
    $('#dots').innerHTML = QS.map(function (_, i) { return '<i class="' + (i < qi ? 'done' : i === qi ? 'now' : '') + '"></i>'; }).join('');
    $('#qtext').textContent = Q.q; $('#qsub').textContent = Q.sub;
    $('#opts').className = 'opts' + (Q.color ? ' colors' : '');
    $('#opts').innerHTML = Q.opts.map(function (o, i) {
      return '<button class="opt' + (ans[qi] === i ? ' on' : '') + '" data-i="' + i + '" style="--bg:' + BLOBS[i % BLOBS.length] + '">' +
        (o.sw ? '<span class="sw" style="background:' + o.sw + '"></span>' : '') + '<span>' + o.t + '</span></button>';
    }).join('');
    $('#qback').style.visibility = 'visible';
    $('#qtext').focus({ preventScroll: true });
  }
  $('#opts').onclick = function (e) {
    var b = e.target.closest('.opt'); if (!b) return;
    ans[qi] = +b.dataset.i; b.classList.add('on');
    setTimeout(function () { if (++qi < QS.length) ask(); else finish(); }, 220);
  };
  $('#qback').onclick = function () { if (qi === 0) show('start'); else { qi--; ask(); } };
  $('#go').onclick = function () { ans = []; qi = 0; show('q'); ask(); };
  $('#retry').onclick = function () { ans = []; qi = 0; show('q'); ask(); };
  document.addEventListener('click', function (e) { if (e.target.id === 'showLast') result(st.last, st.lastW || {}); });

  /* ---------- 採点 ---------- */
  function finish() {
    var w = {}, col = null;
    QS.forEach(function (Q, i) {
      var o = Q.opts[ans[i]]; if (!o) return;
      if (o.col) col = o.col;
      Object.keys(o.w || {}).forEach(function (k) { w[k] = (w[k] || 0) + o.w[k]; });
    });
    var scored = STONES.map(function (s) {
      var sc = 0;
      s.cat.forEach(function (c, k) { sc += (w[c] || 0) * (k === 0 ? 1.5 : 1); });
      if (col && COLSET[col].indexOf(s.col) >= 0) sc += 2.2;
      sc += seed(s.id, ans.join(''))() * 0.3;  // 同点のときの順番(答えが同じなら同じ結果)
      return { id: s.id, sc: sc };
    }).sort(function (a, b) { return b.sc - a.sc; });
    var pick = [scored[0].id];
    // 2つ目は、1つ目と違う運を持つ石を優先して、組み合わせに幅を出す
    var top = Object.keys(w).sort(function (a, b) { return w[b] - w[a]; });
    var second = scored.find(function (x) { return pick.indexOf(x.id) < 0 && byId[x.id].cat.indexOf(top[1] || top[0]) >= 0 && byId[x.id].cat[0] !== byId[pick[0]].cat[0]; });
    pick.push((second || scored[1]).id);
    // 3つ目は、気持ちを整える石(癒し・お守り)か、水晶
    var third = scored.find(function (x) { return pick.indexOf(x.id) < 0 && (byId[x.id].cat.indexOf('heal') >= 0 || byId[x.id].cat.indexOf('protect') >= 0); });
    pick.push(third ? third.id : (pick.indexOf('crystal') < 0 ? 'crystal' : scored[2].id));
    st.last = pick; st.lastW = w; save();
    result(pick, w);
  }

  var ROLES = [['守り石', 'いまのあなたの中心になる石'], ['後押しの石', 'もうひとつの願いを支える石'], ['ととのえの石', '気持ちを落ち着かせ、全体をまとめる石']];
  function result(pick, w) {
    var top = Object.keys(w).sort(function (a, b) { return w[b] - w[a]; }).slice(0, 2);
    var main = byId[pick[0]];
    $('#rtitle').textContent = 'あなたの守り石は「' + main.n + '」';
    $('#rlead').textContent = top.length ? '「' + top.map(function (k) { return LONG[k]; }).join('」と「') + '」を大切にしたい、いまのあなたに合う3つの石です。' : 'いまのあなたに合う3つの石です。';
    $('#rbeads').innerHTML = pick.map(function (id, i) { return '<span class="rb" style="--bg:' + BLOBS[i] + '">' + one(id) + '</span>'; }).join('');
    $('#rlist').innerHTML = pick.map(function (id, i) {
      var s = byId[id];
      return '<li class="ri" style="--bg:' + BLOBS[i] + '"><div class="ri-bead">' + one(id) + '</div><div><p class="ri-role"><span class="en">No.' + (i + 1) + '</span>' + ROLES[i][0] + '<small>' + ROLES[i][1] + '</small></p>' +
        '<h3>' + s.n + '<span>' + s.en + '</span></h3><p class="ri-kw">' + s.kw + '</p><p class="ri-m">' + s.m + '</p>' +
        '<p class="ri-tags">' + s.cat.map(function (c) { return '<span>' + CATS[c] + '</span>'; }).join('') + '</p></div></li>';
    }).join('');
    // 守り石を多めにした並び(守り・後押し・守り・ととのえ…)
    var base = [pick[0], pick[1], pick[0], pick[2]], pattern = [];
    for (var k = 0; k < 21; k++) pattern.push(base[k % 4]);  // 手首15cm・8mm玉の21粒ぶん
    $('#make').href = '../stone/#b=' + pattern.join(',') + '&mm=8&w=15';
    show('res'); $('#rtitle').focus({ preventScroll: true });
  }
  $('#share').onclick = function () {
    if (!st.last) return;
    var t = 'お悩み別ストーン診断の結果、わたしの守り石は「' + byId[st.last[0]].n + '」でした。後押しの石は' + byId[st.last[1]].n + '、ととのえの石は' + byId[st.last[2]].n + '。\n' + location.origin + location.pathname;
    (navigator.clipboard ? navigator.clipboard.writeText(t) : Promise.reject()).then(function () { $('#msg').textContent = '結果をコピーしました。SNSやメッセージに貼りつけてどうぞ。'; },
      function () { window.prompt('この文をコピーしてください', t); });
  };
})();
