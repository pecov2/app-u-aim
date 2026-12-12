(function () {
  'use strict';
  var T = window.TAROT, $ = function (s) { return document.querySelector(s); }, KEY = 'uaim_tarot_v1';
  var mode = 1, picks = [], order = [], revs = {}, busy = false;
  var LABELS = { 1: ['今日のあなた'], 3: ['過去', '現在', '未来'] };
  var hist = []; try { hist = JSON.parse(localStorage.getItem(KEY)) || []; } catch (e) {}
  function save() { try { localStorage.setItem(KEY, JSON.stringify(hist.slice(0, 15))); } catch (e) {} }
  var reduce = false;
  var wait = function (ms) { return new Promise(function (r) { setTimeout(r, reduce ? 0 : ms); }); };

  /* ---------- 占い方 ---------- */
  document.querySelector('.modes').onclick = function (e) {
    var b = e.target.closest('[data-m]'); if (!b || busy) return;
    mode = +b.dataset.m;
    document.querySelectorAll('.modes button').forEach(function (x) { x.setAttribute('aria-checked', x === b); });
    reset();
  };
  function reset() {
    picks = []; busy = false;
    $('#deckArea').hidden = false; $('#fan').hidden = true; $('#slots').hidden = true; $('#reading').hidden = true;
    $('#deck').classList.remove('shuffling');
    $('#step').textContent = mode === 1 ? '知りたいことを思い浮かべて、山札をタップしてください。' : '過去・現在・未来の流れを知りたいことを思い浮かべて、山札をタップしてください。';
  }

  /* ---------- シャッフル → 扇に広げる ---------- */
  $('#deck').onclick = async function () {
    if (busy) return; busy = true;
    $('#deck').classList.add('shuffling');
    $('#step').textContent = 'シャッフルしています…';
    order = T.map(function (_, i) { return i; });
    for (var i = order.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = order[i]; order[i] = order[j]; order[j] = t; }
    revs = {}; var allowRev = $('#rev').checked;
    order.forEach(function (i) { revs[i] = allowRev && Math.random() < .35; });
    await wait(1300);
    $('#deckArea').hidden = true;
    var n = order.length;
    $('#fan').innerHTML = order.map(function (idx, k) {
      var a = (k - (n - 1) / 2) * 2.2, y = Math.abs(k - (n - 1) / 2) * 1.4;
      return '<button class="fc" data-i="' + idx + '" style="--a:' + a.toFixed(1) + 'deg;--y:' + y.toFixed(1) + 'px;animation-delay:' + (k * 25) + 'ms" aria-label="' + (k + 1) + '番目のカード">' + window.backSVG() + '</button>';
    }).join('');
    $('#fan').hidden = false;
    $('#slots').innerHTML = LABELS[mode].map(function (l, k) { return '<div class="slot"><p class="sl">' + l + '</p><div class="tc" id="s' + k + '"><div class="tc-in"><div class="tc-face tc-back">' + window.backSVG() + '</div><div class="tc-face tc-front"></div></div></div></div>'; }).join('');
    $('#slots').hidden = false;
    $('#slots').className = 'slots n' + mode;
    document.querySelectorAll('#slots .tc').forEach(function (x) { x.classList.add('empty'); });
    stepText(); busy = false;
  };
  function stepText() {
    var left = mode - picks.length;
    $('#step').textContent = left > 0 ? (mode === 1 ? 'ピンときた1枚を選んでください。' : 'ピンときたカードを選んでください(あと' + left + '枚)。') : 'カードをめくります…';
  }

  /* ---------- 選ぶ ---------- */
  $('#fan').onclick = async function (e) {
    var b = e.target.closest('.fc'); if (!b || busy || b.classList.contains('gone') || picks.length >= mode) return;
    var idx = +b.dataset.i; picks.push(idx); b.classList.add('gone');
    var k = picks.length - 1, slot = $('#s' + k);
    slot.classList.remove('empty');
    slot.querySelector('.tc-front').innerHTML = '<div class="' + (revs[idx] ? 'rv' : '') + '">' + window.cardSVG(T[idx], 'p' + k) + '</div>';
    stepText();
    if (picks.length === mode) {
      busy = true;
      await wait(500);
      $('#fan').hidden = true;
      for (var i = 0; i < mode; i++) { $('#s' + i).classList.add('flip'); await wait(650); }
      await wait(300);
      showReading();
      busy = false;
    }
  };

  /* ---------- 読み解き ---------- */
  function cardBlock(idx, label) {
    var c = T[idx], r = revs[idx];
    return '<article class="rd" style="--bg:' + c[9] + '"><p class="rd-l">' + label + '</p><h3>' + c[2] + '<span class="pos ' + (r ? 'r' : 'u') + '">' + (r ? '逆位置' : '正位置') + '</span><small>' + c[3] + '</small></h3>' +
      '<p class="rd-kw">' + (r ? c[6] : c[4]) + '</p><p class="rd-m">' + (r ? c[7] : c[5]) + '</p><p class="rd-adv"><b>アドバイス</b>' + c[8] + '</p></article>';
  }
  function showReading() {
    var L = LABELS[mode];
    var html = '';
    if (mode === 3) {
      var kw = picks.map(function (i) { return (revs[i] ? T[i][6] : T[i][4]).split('・')[0]; });
      html += '<div class="sum"><p class="kicker">Story</p><p class="sum-t">「' + kw[0] + '」の過去から、「' + kw[1] + '」の今を通って、「' + kw[2] + '」の未来へ。</p>' +
        '<p class="sum-m">3枚を、ひとつの物語として読んでみてください。いちばん気になったカードのアドバイスから、今日できることを選ぶのがおすすめです。</p></div>';
    }
    html += picks.map(function (i, k) { return cardBlock(i, L[k]); }).join('');
    html += '<div class="r-acts"><button class="btn" id="again">もう一度占う</button><button class="btn btn-ghost" id="copy">結果をコピー</button></div><p class="msg" id="msg" aria-live="polite"></p>';
    $('#reading').innerHTML = html; $('#reading').hidden = false;
    $('#step').textContent = mode === 1 ? '今日のあなたへのカードです。' : 'あなたの流れを表すカードです。';
    $('#again').onclick = reset;
    $('#copy').onclick = function () {
      var t = 'タロット' + (mode === 1 ? '今日の1枚' : '3枚引き') + ': ' + picks.map(function (i, k) { return L[k] + '=' + T[i][2] + '(' + (revs[i] ? '逆' : '正') + ')'; }).join(' / ') + '\n' + location.origin + location.pathname;
      (navigator.clipboard ? navigator.clipboard.writeText(t) : Promise.reject()).then(function () { $('#msg').textContent = 'コピーしました。'; }, function () { window.prompt('この文をコピーしてください', t); });
    };
    var d = new Date();
    hist.unshift({ t: (d.getMonth() + 1) + '/' + d.getDate() + ' ' + ('0' + d.getHours()).slice(-2) + ':' + ('0' + d.getMinutes()).slice(-2), m: mode, c: picks.map(function (i) { return [i, revs[i] ? 1 : 0]; }) });
    save(); renderHist();
    $('#reading').scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
  }

  /* ---------- 履歴 ---------- */
  function renderHist() {
    if (!hist.length) { $('#hist').hidden = true; return; }
    $('#hist').hidden = false;
    $('#histList').innerHTML = hist.slice(0, 10).map(function (h) {
      return '<li><span class="ht">' + h.t + '</span><span class="hm">' + (h.m === 1 ? '1枚' : '3枚') + '</span>' + h.c.map(function (x) { return '<button class="hc" data-i="' + x[0] + '">' + T[x[0]][2] + (x[1] ? '<small>逆</small>' : '') + '</button>'; }).join('') + '</li>';
    }).join('');
  }
  $('#histList').onclick = function (e) { var b = e.target.closest('[data-i]'); if (b) openCard(+b.dataset.i); };

  /* ---------- 図鑑 ---------- */
  $('#book').innerHTML = T.map(function (c, i) { return '<button class="bk" data-i="' + i + '" aria-label="' + c[2] + '">' + window.cardSVG(c, 'b' + i) + '<span class="bk-kw">' + c[4] + '</span></button>'; }).join('');
  $('#book').onclick = function (e) { var b = e.target.closest('[data-i]'); if (b) openCard(+b.dataset.i); };
  var dlg = $('#dlg');
  function openCard(i) {
    var c = T[i];
    $('#dlgBody').innerHTML = '<div class="dh"><div class="dh-card">' + window.cardSVG(c, 'd') + '</div><div><p class="kicker">' + c[3] + '</p><h3 id="dlgT">' + c[1] + '. ' + c[2] + '</h3></div></div>' +
      '<div class="dsec u"><p class="dl"><span class="pos u">正位置</span>' + c[4] + '</p><p>' + c[5] + '</p></div>' +
      '<div class="dsec r"><p class="dl"><span class="pos r">逆位置</span>' + c[6] + '</p><p>' + c[7] + '</p></div>' +
      '<p class="rd-adv"><b>アドバイス</b>' + c[8] + '</p>';
    if (dlg.showModal) dlg.showModal(); else dlg.setAttribute('open', '');
  }
  $('#dlgX').onclick = function () { dlg.close(); };
  dlg.addEventListener('click', function (e) { if (e.target === dlg) dlg.close(); });

  reset(); renderHist();
})();
