(function () {
  var QB = window.QB, $ = function (s) { return document.querySelector(s); };
  var N = 10, KEY = 'myon-quiz-v1';
  var TITLES = [[10, 'ミュオン賢者', 'すべて正解。100のアプリの叡智が、あなたの中に。'], [8, '星読みの達人', 'ほとんど正解。見えない世界の地図が、くっきり見えています。'], [6, '叡智の旅人', '半分以上正解。知らない扉の先にも、たのしい発見があります。'], [4, '見習い探究者', 'いい調子。気になった答えから、アプリをのぞいてみて。'], [0, 'はじまりの一歩', '知らないことに出会えたのが、いちばんの収穫です。']];
  function rng(seed) { var a = seed >>> 0; return function () { a = a + 0x6D2B79F5 | 0; var t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
  function shuffle(arr, r) { arr = arr.slice(); for (var i = arr.length - 1; i > 0; i--) { var j = Math.floor(r() * (i + 1)), t = arr[i]; arr[i] = arr[j]; arr[j] = t; } return arr; }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function today() { var d = new Date(Date.now() + 9 * 3600000); return d.getUTCFullYear() * 10000 + (d.getUTCMonth() + 1) * 100 + d.getUTCDate(); }
  function load() { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { return {}; } }
  function save(o) { try { localStorage.setItem(KEY, JSON.stringify(o)); } catch (e) {} }

  var appKeys = Object.keys(QB.apps), state = null, genre = 'all';
  var params = new URLSearchParams(location.search);

  // ジャンルのチップ
  var counts = {}; appKeys.forEach(function (k) { var c = QB.apps[k].c; counts[c] = (counts[c] || 0) + 1; });
  var chips = '<button class="chip on" data-g="all">ぜんぶ</button>' + QB.cats.map(function (c, i) { return counts[i] ? '<button class="chip" data-g="' + i + '">' + c[1] + '</button>' : ''; }).join('');
  $('#qgen').innerHTML = chips;
  var total = 0; appKeys.forEach(function (k) { total += QB.apps[k].q.length; });
  $('#qstat').textContent = appKeys.length + 'のアプリから、' + total + '問';
  $('#qgen').addEventListener('click', function (e) { var b = e.target.closest('.chip'); if (!b) return; genre = b.dataset.g; [].forEach.call(document.querySelectorAll('#qgen .chip'), function (x) { x.classList.toggle('on', x === b); }); });

  function build(seed, g) {
    var r = rng(seed), keys = appKeys.filter(function (k) { return g === 'all' || String(QB.apps[k].c) === String(g); });
    if (!keys.length) keys = appKeys.slice();
    keys = shuffle(keys, r); var qs = [], used = {}, i = 0, guard = 0;
    while (qs.length < N && guard++ < 500) {
      var k = keys[i++ % keys.length], A = QB.apps[k], it = A.q[Math.floor(r() * A.q.length)], id = k + '|' + it[0];
      if (used[id]) continue; used[id] = 1;
      // 同じ種類のなかから、答えと重ならず、問題文にも出てこない選択肢だけを使う
      var diff = function (x) { return x[0].indexOf(it[0]) < 0 && it[0].indexOf(x[0]) < 0 && it[1].indexOf(x[0].replace(/[((].*$/, '')) < 0; };
      var pool = A.q.filter(function (x) { return diff(x) && (x[4] || 0) === (it[4] || 0); });
      var others = [], seenN = {}; shuffle(pool, r).forEach(function (x) { if (others.length < 3 && !seenN[x[0]]) { seenN[x[0]] = 1; others.push(x[0]); } });
      if (others.length < 3) continue;
      qs.push({ app: k, name: A.n, cat: QB.cats[A.c][1], it: it, opts: shuffle([it[0]].concat(others), r) });
    }
    return qs;
  }
  function start(seed, g, daily) {
    state = { seed: seed, g: g, daily: daily, qs: build(seed, g), i: 0, score: 0, log: [] };
    $('#qsetup').hidden = true; $('#qinv').hidden = true; $('#qres').hidden = true; $('#qplay').hidden = false; show();
    $('#qplay').scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
  function show() {
    var q = state.qs[state.i];
    $('#qbar i').style.width = (state.i / N * 100) + '%';
    $('#qnum').textContent = (state.i + 1) + ' / ' + N;
    $('#qcat').textContent = q.name;
    $('#qtext').textContent = q.it[1];
    $('#qask').textContent = q.it[1].indexOf('?') >= 0 ? '' : q.it[1].indexOf('◯◯') >= 0 ? '「◯◯」にあてはまるのは?' : 'これは、どれのこと?';
    $('#qopts').innerHTML = q.opts.map(function (o) { return '<button class="qo" data-o="' + esc(o) + '">' + esc(o) + '</button>'; }).join('');
    $('#qfb').hidden = true;
  }
  $('#qopts').addEventListener('click', function (e) {
    var b = e.target.closest('.qo'); if (!b || $('#qopts').dataset.done === '1') return;
    var q = state.qs[state.i], ok = b.dataset.o === q.it[0];
    $('#qopts').dataset.done = '1';
    [].forEach.call(document.querySelectorAll('.qo'), function (x) { x.disabled = true; if (x.dataset.o === q.it[0]) x.classList.add('ok'); });
    if (!ok) b.classList.add('ng'); else state.score++;
    state.log.push([q, ok]);
    $('#qfb').hidden = false;
    $('#qfbh').textContent = ok ? '正解!' : '残念…正解は「' + q.it[0] + '」';
    $('#qfbh').className = ok ? 'okc' : 'ngc';
    $('#qfbp').innerHTML = '<b>' + esc(q.it[0]) + '</b>' + (q.it[2] ? '  ― ' + esc(q.it[2]) : '') + '<br><a href="../' + q.app + '/' + '">' + esc(q.name) + 'で学ぶ →</a>';
    $('#qnext').textContent = state.i === N - 1 ? '結果を見る' : '次の問題へ';
    $('#qnext').focus({ preventScroll: true });
  });
  $('#qnext').addEventListener('click', function () {
    $('#qopts').dataset.done = '';
    if (++state.i < N) show(); else result();
  });

  function shareURL() { return 'https://app.u-aim.com/quiz/?q=' + state.seed + '&g=' + state.g + (state.daily ? '&d=1' : '') + '&s=' + state.score; }
  function shareText() { var t = title(state.score); return (state.daily ? 'Myonクイズ「今日の10問」' : 'Myonクイズ') + 'で' + state.score + '/' + N + '問正解!称号は「' + t[1] + '」。同じ問題に挑戦してみて'; }
  function title(s) { for (var i = 0; i < TITLES.length; i++) if (s >= TITLES[i][0]) return TITLES[i]; }
  function result() {
    $('#qbar i').style.width = '100%';
    $('#qplay').hidden = true; $('#qres').hidden = false;
    var t = title(state.score);
    $('#rscore').innerHTML = '<b>' + state.score + '</b><small>/ ' + N + '問</small>';
    $('#rtitle').textContent = t[1]; $('#rmsg').textContent = t[2];
    var st = load(); st.played = (st.played || 0) + 1; st.best = Math.max(st.best || 0, state.score);
    if (state.daily) { st.daily = st.daily || {}; st.daily[state.seed] = state.score; }
    save(st); stats();
    var ch = params.get('s');
    $('#rvs').hidden = !(ch !== null && String(state.seed) === params.get('q'));
    if (!$('#rvs').hidden) { var c = +ch; $('#rvs').textContent = state.score > c ? '友だち(' + c + '問)に勝ちました!' : state.score === c ? '友だちと同点(' + c + '問)!' : '友だちは' + c + '問正解。もう一度挑戦してみる?'; }
    $('#rlog').innerHTML = state.log.map(function (x, i) { var q = x[0]; return '<li class="' + (x[1] ? 'rok' : 'rng') + '"><span>' + (x[1] ? '○' : '×') + '</span><b>' + esc(q.it[0]) + '</b><a href="../' + q.app + '/">' + esc(q.name) + ' →</a></li>'; }).join('');
    $('#qres').scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
  $('#sx').addEventListener('click', function () { window.open('https://twitter.com/intent/tweet?text=' + encodeURIComponent(shareText()) + '&url=' + encodeURIComponent(shareURL()) + '&hashtags=Myonクイズ', '_blank', 'noopener'); });
  $('#sl').addEventListener('click', function () { window.open('https://social-plugins.line.me/lineit/share?url=' + encodeURIComponent(shareURL()) + '&text=' + encodeURIComponent(shareText()), '_blank', 'noopener'); });
  $('#sc').addEventListener('click', function () {
    var txt = shareText() + '\n' + shareURL(), m = $('#smsg');
    function done() { m.textContent = 'リンクをコピーしました'; }
    if (navigator.clipboard) navigator.clipboard.writeText(txt).then(done, function () { m.textContent = txt; }); else m.textContent = txt;
  });
  if (navigator.share) { $('#sn').hidden = false; $('#sn').addEventListener('click', function () { navigator.share({ title: 'Myonクイズ', text: shareText(), url: shareURL() }).catch(function () {}); }); }
  $('#ragain').addEventListener('click', function () { start(Math.floor(Math.random() * 1e9), genre, false); });
  $('#rback').addEventListener('click', function () { $('#qres').hidden = true; $('#qsetup').hidden = false; $('#qsetup').scrollIntoView({ behavior: 'smooth' }); });
  $('#bdaily').addEventListener('click', function () { start(today(), 'all', true); });
  $('#brand').addEventListener('click', function () { start(Math.floor(Math.random() * 1e9), genre, false); });

  function stats() {
    var st = load(), d = st.daily && st.daily[today()];
    $('#qme').textContent = st.played ? 'これまで' + st.played + '回挑戦・最高' + st.best + '問' + (d !== undefined ? '・今日の10問は' + d + '問正解' : '') : '';
  }
  stats();

  // ジャンル指定で来たとき(?g=番号)
  if (params.get('g') && !params.get('q') && counts[params.get('g')]) { genre = params.get('g'); [].forEach.call(document.querySelectorAll('#qgen .chip'), function (x) { x.classList.toggle('on', x.dataset.g === genre); }); setTimeout(function () { $('#qsetup').scrollIntoView({ block: 'start' }); }, 300); }
  // 共有リンクから来たとき
  if (params.get('q')) {
    var seed = parseInt(params.get('q'), 10) || 1, g = params.get('g') || 'all', s = params.get('s');
    if (g !== 'all' && !counts[g]) g = 'all';
    $('#qinv').hidden = false;
    $('#qinvt').textContent = s !== null ? '友だちはこの10問で' + s + '問正解しました。あなたは何問?' : 'この10問に挑戦してみよう。';
    $('#binv').addEventListener('click', function () { start(seed, g, params.get('d') === '1'); });
  }
})();
