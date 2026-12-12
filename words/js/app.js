(function () {
  'use strict';
  var WORDS = window.WORDS.concat((window.WORDS_EXTRA || []).map(function (a) { return { id: a[0], en: a[0], pos: '', ja: a[1], ex: '', exJa: '', emoji: '' }; })), KEY = 'uaim_words_v1';
  var $ = function (s) { return document.querySelector(s); };
  var main = $('#main');
  var state = load();
  var today = function () { return SRS.dayKey(); };

  function load() {
    try { var s = JSON.parse(localStorage.getItem(KEY)); if (s && s.prog) return s; } catch (e) {}
    return { prog: {}, log: {}, goal: 10, auto: true };
  }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) {} }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  var byId = {}; WORDS.forEach(function (w) { byId[w.id] = w; });

  function pic(w) {
    if (!w.emoji && !w.img) return '';
    return '<div class="pic">' + (w.img ? '<img src="img/' + esc(w.img) + '" alt="" onerror="this.parentNode.textContent=\'' + w.emoji + '\'">' : w.emoji) + '</div>';
  }
  function speak(text) {
    if (!('speechSynthesis' in window)) return;
    var v = vol(); if (v <= 0) { speechSynthesis.cancel(); return; }
    var u = new SpeechSynthesisUtterance(text); u.lang = 'en-US'; u.rate = 0.9; u.volume = v / 100;
    speechSynthesis.cancel(); speechSynthesis.speak(u);
  }
  /* 音量(0〜100)。0 で読み上げなし */
  function vol() { return state.vol == null ? 100 : state.vol; }
  function volCtl(id) {
    var v = vol();
    return '<div class="vol"><button class="volmute" id="' + id + 'm" aria-label="消音の切り替え">' + (v ? '🔊' : '🔇') + '</button>' +
      '<input type="range" id="' + id + '" min="0" max="100" step="10" value="' + v + '" aria-label="音量">' +
      '<span class="volv" id="' + id + 'v">' + v + '%</span></div>';
  }
  function bindVol(id, preview) {
    var r = $('#' + id), m = $('#' + id + 'm'), lab = $('#' + id + 'v');
    function set(v, say) {
      if (v > 0) state.lastVol = v;
      state.vol = v; save(); r.value = v; lab.textContent = v + '%'; m.textContent = v ? '🔊' : '🔇';
      if (say && preview) speak(preview);
    }
    r.oninput = function () { set(+r.value, false); };
    r.onchange = function () { set(+r.value, true); };
    m.onclick = function () { set(vol() ? 0 : (state.lastVol || 100), true); };
  }
  function record(n) { var t = today(); state.log[t] = (state.log[t] || 0) + n; save(); }

  function counts() {
    var t = today(), seen = 0, mastered = 0;
    WORDS.forEach(function (w) { var p = state.prog[w.id]; if (p) { seen++; if (SRS.isMastered(p)) mastered++; } });
    return { seen: seen, mastered: mastered, due: SRS.dueList(WORDS, state.prog, t).length,
      newToday: state.log['new_' + t] || 0, streak: SRS.streak(state.log, t), doneToday: state.log[t] || 0 };
  }

  /* ---------- ホーム ---------- */
  function home() {
    var c = counts(), left = Math.max(0, state.goal - c.newToday), newAvail = SRS.newList(WORDS, state.prog, left).length;
    var pct = Math.round(c.mastered / WORDS.length * 100);
    main.innerHTML =
      '<p class="lead">英単語' + WORDS.length + '語を、テストで繰り返して覚える。最初の100語はTOEIC頻出語(絵・例文つき)。復習日は忘却曲線に沿って自動で決まります。</p>' +
      '<div class="stats"><div><div class="v">' + c.streak + '</div><div class="k">連続日数</div></div>' +
      '<div><div class="v">' + c.seen + '</div><div class="k">学習済み</div></div>' +
      '<div><div class="v">' + c.mastered + '</div><div class="k">習得</div></div>' +
      '<div><div class="v">' + c.due + '</div><div class="k">今日の復習</div></div></div>' +
      '<div class="small">習得 ' + pct + '%</div><div class="bar"><i style="width:' + pct + '%"></i></div>' +
      '<button class="btn" id="bLearn"' + (newAvail ? '' : ' disabled') + '>新しい単語を覚える<small>今日あと' + newAvail + '語</small></button>' +
      '<button class="btn sub" id="bReview"' + (c.due ? '' : ' disabled') + '>復習する<small>' + c.due + '語</small></button>' +
      '<button class="btn sub" id="bFav"' + (favs().length >= 4 ? '' : ' disabled') + '>お気に入りでテスト<small>' + favs().length + '語</small></button>' +
      '<section class="about"><h2>この単語アプリについて</h2><p>最初の100語はTOEICのビジネス場面でよく出る語、その後は使用頻度の高い順に約9,800語が続きます(意味はパブリックドメインの辞書「EJDict」をもとに短くまとめています)。単語と意味を見て、4択テストで確認します。正解すると次の復習までの間隔が1日→2日→4日→8日…と延び、間違えると短くなります。音声はお使いのブラウザの読み上げ機能で再生されます。学習記録はこの端末のブラウザにだけ保存されます(設定からバックアップできます)。</p></section>';
    $('#bLearn').onclick = learn;
    $('#bReview').onclick = function () { quiz(SRS.dueList(WORDS, state.prog, today()).slice(0, 20), '復習'); };
    $('#bFav').onclick = function () { quiz(SRS.shuffle(favs()).slice(0, 20), 'お気に入り'); };
  }
  function favs() { return WORDS.filter(function (w) { return state.prog[w.id] && state.prog[w.id].fav; }); }

  /* ---------- 新規学習: いきなり4択 → 答え合わせで意味と例文を見る ---------- */
  function learn() {
    var left = Math.max(0, state.goal - counts().newToday);
    quiz(SRS.newList(WORDS, state.prog, Math.min(left, 10)), '新規', true);
  }
  function toggleFav(w) {
    var p = state.prog[w.id] || (state.prog[w.id] = { stage: 0, due: today(), seen: 0, ok: 0, ng: 0, pending: true });
    p.fav = !p.fav; save();
  }

  /* ---------- 4択テスト ---------- */
  var MODES = [['en2ja', '英語→意味'], ['ja2en', '意味→英語'], ['listen', '音声→英語'], ['mix', 'ミックス']];
  function quiz(list, title, isNew, free) {
    if (!list.length) return home();
    var order = SRS.shuffle(list), i = 0, ok = 0, wrong = [];
    function show() {
      var w = order[i], opts = SRS.choices(WORDS, w);
      var mode = isNew ? 'en2ja' : (state.qmode || 'en2ja');
      if (mode === 'mix') mode = ['en2ja', 'ja2en', 'listen'][Math.floor(Math.random() * 3)];
      var label = function (o) { return mode === 'en2ja' ? o.ja : o.en; };
      var q = mode === 'en2ja' ? '<div class="word">' + esc(w.en) + '</div><button class="iconbtn" id="sp">🔊</button>'
        : mode === 'ja2en' ? '<div class="mean" style="font-size:26px">' + esc(w.ja) + '</div><div class="pos">この意味の英単語は?</div>'
        : '<button class="iconbtn bigsp" id="sp">🔊 もう一度聞く</button><div class="pos">聞こえた英単語は?</div>';
      main.innerHTML = '<div class="qtop"><div class="prog">' + title + ' ' + (i + 1) + ' / ' + order.length + '</div>' + volCtl('qv') + '</div><div class="flash">' +
        (mode === 'listen' ? '' : pic(w)) + q + '</div><div class="opts" id="opts"></div><div id="fb"></div>';
      bindVol('qv', w.en);
      if (mode !== 'ja2en') speak(w.en);
      if ($('#sp')) $('#sp').onclick = function () { speak(w.en); };
      var box = $('#opts'), done = false;
      opts.forEach(function (o) {
        var b = document.createElement('button'); b.textContent = label(o); b.dataset.id = o.id;
        b.onclick = function () {
          if (done) return; done = true;
          var good = o.id === w.id;
          b.classList.add(good ? 'good' : 'bad');
          if (!good) Array.prototype.forEach.call(box.children, function (x) { if (x.dataset.id === w.id) x.classList.add('good'); });
          answer(w, good);
          if (good) ok++; else wrong.push(w);
          if (mode !== 'en2ja') speak(w.en);
          $('#fb').innerHTML = '<div class="ex"><b>' + esc(w.en) + '</b> ' + esc(w.ja) + (w.ex ? '<div style="margin-top:6px">' + esc(w.ex) + '</div><div class="j">' + esc(w.exJa) + '</div>' : '') + '</div>' +
            '<button class="iconbtn" id="fv2">☆ お気に入り</button><button class="iconbtn" id="sp2">🔊 発音</button>' +
            '<button class="btn" id="nx" style="margin-top:12px">' + (i + 1 < order.length ? '次へ' : '結果を見る') + '</button>';
          $('#sp2').onclick = function () { speak(w.en); };
          $('#fv2').onclick = function () { toggleFav(w); this.textContent = (state.prog[w.id] && state.prog[w.id].fav) ? '★ お気に入り' : '☆ お気に入り'; };
          $('#nx').onclick = function () { if (++i < order.length) show(); else result(); };
          $('#nx').focus();
        };
        box.appendChild(b);
      });
    }
    function answer(w, good) {
      record(1);
      if (free) return;
      var prev = state.prog[w.id];
      if (prev && prev.pending) prev = null;
      var fav = state.prog[w.id] && state.prog[w.id].fav;
      var s = SRS.next(prev, good, today()); s.fav = !!fav; state.prog[w.id] = s;
      if (isNew && !prev) state.log['new_' + today()] = (state.log['new_' + today()] || 0) + 1;
      save();
    }
    function result() {
      main.innerHTML = '<div class="flash"><div class="big" style="font-size:44px;font-weight:800">' + ok + ' / ' + order.length + '</div><div class="pos">正解</div></div>' +
        (wrong.length ? '<h2>間違えた単語' + (free ? '' : '(明日もう一度出ます)') + '</h2><ul class="list">' + wrong.map(function (w) {
          return '<li><span class="em">' + (w.emoji || '') + '</span><span class="t"><b>' + esc(w.en) + '</b><span>' + esc(w.ja) + '</span></span></li>'; }).join('') + '</ul>' : '<p class="lead">全問正解です。</p>') +
        (free ? '<button class="btn" id="again" style="margin-top:14px">もう一度</button>' : '') +
        '<button class="btn' + (free ? ' sub' : '') + '" id="hm" style="margin-top:' + (free ? 0 : 14) + 'px">ホームへ</button>';
      $('#hm').onclick = function () { setMenu('home'); home(); };
      if (free) $('#again').onclick = function () { quizMenu(true); };
    }
    show();
  }

  /* ---------- クイズ(好きな範囲で挑戦) ---------- */
  var QS = { src: 'seen', n: 10 };
  function quizMenu(autostart) {
    function pool() {
      var p = state.prog;
      if (QS.src === 'seen') return WORDS.filter(function (w) { return p[w.id] && !p[w.id].pending; });
      if (QS.src === 'fav') return favs();
      if (QS.src === 'ng') return WORDS.filter(function (w) { return p[w.id] && p[w.id].ng > 0 && !SRS.isMastered(p[w.id]); });
      if (QS.src === 'toeic') return WORDS.slice(0, 100);
      return WORDS;
    }
    function start() {
      var l = SRS.shuffle(pool()).slice(0, QS.n);
      if (l.length) quiz(l, 'クイズ', false, true);
    }
    if (autostart) return start();
    function chips(items, cur, key) {
      return '<div class="chips" data-k="' + key + '">' + items.map(function (x) {
        return '<button data-v="' + x[0] + '"' + (String(x[0]) === String(cur) ? ' class="on"' : '') + '>' + x[1] + '</button>'; }).join('') + '</div>';
    }
    function draw() {
      var n = pool().length;
      main.innerHTML = '<p class="lead">好きな範囲から4択で出題します。ここでの結果は復習スケジュールには影響しません。</p>' +
        '<h2>出題の形</h2>' + chips(MODES, state.qmode || 'en2ja', 'mode') +
        '<h2>範囲</h2>' + chips([['seen', '学習済み'], ['toeic', 'TOEIC100'], ['all', '全単語'], ['fav', '★お気に入り'], ['ng', '苦手']], QS.src, 'src') +
        '<h2>問題数</h2>' + chips([[10, '10問'], [20, '20問'], [50, '50問']], QS.n, 'n') +
        '<div class="small">この範囲: ' + n + '語</div>' +
        '<button class="btn" id="go"' + (n ? '' : ' disabled') + '>スタート</button>';
      main.querySelectorAll('.chips').forEach(function (c) {
        c.onclick = function (e) {
          var v = e.target.dataset.v; if (v === undefined) return;
          if (c.dataset.k === 'mode') { state.qmode = v; save(); } else if (c.dataset.k === 'src') QS.src = v; else QS.n = +v;
          draw();
        };
      });
      $('#go').onclick = start;
    }
    draw();
  }

  /* ---------- 単語帳 ---------- */
  var LF = { filter: 'all', q: '', limit: 100 };
  function list() {
    function match(w) {
      var p = state.prog[w.id];
      if (LF.filter === 'fav' && !(p && p.fav)) return false;
      if (LF.filter === 'ng' && !(p && p.ng > 0 && !SRS.isMastered(p))) return false;
      if (LF.filter === 'done' && !SRS.isMastered(p)) return false;
      if (LF.filter === 'new' && p && !p.pending) return false;
      if (LF.q && (w.en + ' ' + w.ja).toLowerCase().indexOf(LF.q) < 0) return false;
      return true;
    }
    function draw(keepFocus) {
      var items = WORDS.filter(match), shown = items.slice(0, LF.limit);
      main.innerHTML = '<input type="search" id="q" placeholder="単語・意味で検索" value="' + esc(LF.q) + '" style="margin-bottom:10px">' +
        '<div class="chips" id="fl">' + [['all', 'すべて'], ['new', '未学習'], ['fav', '★お気に入り'], ['ng', '苦手'], ['done', '習得済み']].map(function (f) {
        return '<button data-f="' + f[0] + '"' + (f[0] === LF.filter ? ' class="on"' : '') + '>' + f[1] + '</button>'; }).join('') + '</div>' +
        '<div class="small">' + items.length + '語</div><ul class="list">' + (shown.map(function (w) {
          var p = state.prog[w.id];
          return '<li><span class="em">' + (w.emoji || '') + '</span><span class="t" data-id="' + w.id + '"><b>' + esc(w.en) + '</b><span>' + esc(w.ja) + '</span></span>' +
            '<span class="st">' + (p && !p.pending ? (SRS.isMastered(p) ? '習得' : '次 ' + p.due.slice(5)) : '未学習') + '</span>' +
            '<button class="fav" data-id="' + w.id + '" aria-label="お気に入り">' + (p && p.fav ? '★' : '☆') + '</button></li>'; }).join('') || '<li>該当する単語がありません</li>') + '</ul>' +
        (items.length > shown.length ? '<button class="btn sub" id="more" style="margin-top:12px">もっと見る(残り' + (items.length - shown.length) + '語)</button>' : '');
      var q = $('#q');
      q.oninput = function () { LF.q = q.value.trim().toLowerCase(); LF.limit = 100; draw(true); };
      if (keepFocus) { q.focus(); q.setSelectionRange(q.value.length, q.value.length); }
      $('#fl').onclick = function (e) { if (e.target.dataset.f) { LF.filter = e.target.dataset.f; LF.limit = 100; draw(); } };
      if ($('#more')) $('#more').onclick = function () { LF.limit += 200; draw(); };
      main.querySelectorAll('.list .t').forEach(function (el) { el.style.cursor = 'pointer'; el.onclick = function () { speak(el.dataset.id); }; });
      main.querySelectorAll('.fav').forEach(function (b) { b.onclick = function () { toggleFav(byId[b.dataset.id]); draw(); }; });
    }
    draw();
  }

  /* ---------- 記録(カレンダー) ---------- */
  var calMonth = null;
  function cal() {
    var now = new Date(); if (!calMonth) calMonth = new Date(now.getFullYear(), now.getMonth(), 1);
    var y = calMonth.getFullYear(), m = calMonth.getMonth(), first = new Date(y, m, 1).getDay(), days = new Date(y, m + 1, 0).getDate();
    var cells = '', k, total = 0;
    ['日', '月', '火', '水', '木', '金', '土'].forEach(function (d) { cells += '<b>' + d + '</b>'; });
    for (k = 0; k < first; k++) cells += '<span class="nil"></span>';
    for (k = 1; k <= days; k++) {
      var key = SRS.dayKey(new Date(y, m, k)), n = state.log[key] || 0; total += n;
      cells += '<span class="' + (n ? 'on ' : '') + (key === today() ? 'today' : '') + '" title="' + n + '問">' + k + '</span>';
    }
    var c = counts();
    main.innerHTML = '<div class="stats"><div><div class="v">' + c.streak + '</div><div class="k">連続日数</div></div><div><div class="v">' + c.doneToday + '</div><div class="k">今日の回答</div></div>' +
      '<div><div class="v">' + total + '</div><div class="k">今月の回答</div></div><div><div class="v">' + c.mastered + '</div><div class="k">習得</div></div></div>' +
      '<div class="calhead"><button id="pv">‹</button><span>' + y + '年' + (m + 1) + '月</span><button id="nx">›</button></div><div class="cal">' + cells + '</div>' +
      '<p class="small">黒い日は学習した日です。</p>';
    $('#pv').onclick = function () { calMonth = new Date(y, m - 1, 1); cal(); };
    $('#nx').onclick = function () { calMonth = new Date(y, m + 1, 1); cal(); };
  }

  /* ---------- 設定 ---------- */
  function settings() {
    main.innerHTML = '<h2>1日の目標</h2><div class="set"><input type="number" id="goal" min="1" max="50" value="' + state.goal + '"><span>語 / 日(新しく覚える数)</span></div>' +
      '<h2>音量</h2>' + volCtl('sv') + '<button class="iconbtn" id="svt">🔊 試しに聞く</button>' +
      '<p class="small">0% にすると発音を読み上げません。クイズ画面の右上でも変えられます。端末やブラウザによっては、この音量が効かず本体の音量だけで変わる場合があります。</p>' +
      '<h2>バックアップ</h2><p class="small">学習記録はこのブラウザにだけ保存されます。機種変更やデータ削除に備えて、コピーして保管できます。</p>' +
      '<button class="btn sub" id="ex">記録を書き出す</button><textarea id="ta" placeholder="ここに書き出した記録を貼り付けて「読み込む」"></textarea>' +
      '<button class="btn sub" id="im" style="margin-top:8px">読み込む</button><div class="msg" id="msg" hidden></div>' +
      '<h2>リセット</h2><button class="btn sub" id="rs">すべての記録を消す</button>';
    bindVol('sv', 'Hello, this is the volume.');
    $('#svt').onclick = function () { speak('Hello, this is the volume.'); };
    $('#goal').onchange = function () { var v = Math.max(1, Math.min(50, +this.value || 10)); state.goal = v; this.value = v; save(); };
    $('#ex').onclick = function () { $('#ta').value = JSON.stringify(state); $('#ta').select(); };
    $('#im').onclick = function () {
      var m = $('#msg'); m.hidden = false;
      try { var s = JSON.parse($('#ta').value); if (!s.prog || !s.log) throw 0; state = s; save(); m.style.color = '#111'; m.style.borderColor = '#111'; m.textContent = '読み込みました。'; }
      catch (e) { m.style.color = ''; m.style.borderColor = ''; m.textContent = '読み込めませんでした。書き出した文字列をそのまま貼ってください。'; }
    };
    $('#rs').onclick = function () { if (confirm('学習記録をすべて消します。元に戻せません。よろしいですか?')) { state = { prog: {}, log: {}, goal: 10, vol: vol() }; save(); home(); setMenu('home'); } };
  }

  var views = { home: home, quiz: quizMenu, list: list, cal: cal, set: settings };
  function setMenu(v) { document.querySelectorAll('#menu button').forEach(function (b) { b.classList.toggle('on', b.dataset.v === v); }); }
  document.querySelectorAll('#menu button').forEach(function (b) {
    b.onclick = function () { setMenu(b.dataset.v); views[b.dataset.v](); window.scrollTo(0, 0); };
  });
  setMenu('home'); home();
})();
