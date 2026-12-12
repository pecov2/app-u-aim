(function () {
  'use strict';
  var $ = function (s) { return document.querySelector(s); }, KEY = 'myon-synchro-v1';
  var CAT = { num: ['数字', '#F5D66D'], meet: ['出会い・再会', '#F5C2D6'], word: ['言葉・本・歌', '#7FA9D9'], dream: ['夢', '#DCCFF6'], animal: ['動物・自然', '#B9D19E'], other: ['そのほか', '#F8C4A8'] };
  var FEEL = ['うれしい', 'ふしぎ', 'ぞくっとした', 'あたたかい', 'ざわざわ'];
  function load() { try { return JSON.parse(localStorage.getItem(KEY)) || []; } catch (e) { return []; } }
  function save(a) { try { localStorage.setItem(KEY, JSON.stringify(a)); return true; } catch (e) { return false; } }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  var data = load(), filt = 'all', storageOK = save(data);
  if (!storageOK) $('#warn').hidden = false;
  function today() { var d = new Date(); return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2); }
  $('#date').value = today();
  $('#cats').innerHTML = Object.keys(CAT).map(function (k, i) { return '<label class="ct" style="--c:' + CAT[k][1] + '"><input type="radio" name="cat" value="' + k + '"' + (i ? '' : ' checked') + '><span>' + CAT[k][0] + '</span></label>'; }).join('');
  $('#feels').innerHTML = FEEL.map(function (f, i) { return '<label class="fe"><input type="radio" name="feel" value="' + f + '"' + (i ? '' : ' checked') + '><span>' + f + '</span></label>'; }).join('');
  $('#form').addEventListener('submit', function (e) {
    e.preventDefault();
    var what = $('#what').value.trim(); if (!what) { $('#msg').textContent = '何が起きたかを書いてください。'; return; }
    var it = { id: Date.now(), d: $('#date').value || today(), c: document.querySelector('input[name=cat]:checked').value, w: what, f: document.querySelector('input[name=feel]:checked').value, m: $('#mean').value.trim() };
    data.unshift(it); data.sort(function (a, b) { return b.d < a.d ? -1 : b.d > a.d ? 1 : b.id - a.id; });
    $('#msg').textContent = save(data) ? '記録しました。' : 'この端末では保存できませんでした。';
    $('#what').value = ''; $('#mean').value = ''; render();
  });
  function render() {
    var list = data.filter(function (x) { return filt === 'all' || x.c === filt; });
    $('#count').textContent = data.length + '件の記録';
    $('#list').innerHTML = list.length ? list.map(function (x) { var c = CAT[x.c] || CAT.other; return '<li style="--c:' + c[1] + '"><div class="lh"><span class="tg">' + c[0] + '</span><time>' + x.d.replace(/-/g, '/') + '</time><span class="fl">' + esc(x.f) + '</span><button class="del" data-id="' + x.id + '" aria-label="この記録を削除">×</button></div><p class="w">' + esc(x.w) + '</p>' + (x.m ? '<p class="m"><b>わたしにとっての意味</b>' + esc(x.m) + '</p>' : '') + nums(x.w) + '</li>'; }).join('') : '<li class="empty">まだ記録がありません。ふしぎな偶然に気づいたら、ここに書きとめてみましょう。</li>';
    stats();
  }
  function nums(t) {
    var m = String(t).match(/(\d)\1{1,}|1234|1212|1010|1122/g); if (!m) return '';
    var n = m[0]; return '<p class="an">ゾロ目・並びの数字「' + n + '」 <a href="../angel/">エンジェルナンバー辞典で意味を見る →</a></p>';
  }
  function stats() {
    if (!data.length) { $('#stats').innerHTML = ''; return; }
    var by = {}, fe = {}, num = {}; data.forEach(function (x) { by[x.c] = (by[x.c] || 0) + 1; fe[x.f] = (fe[x.f] || 0) + 1; (String(x.w).match(/(\d)\1{1,}/g) || []).forEach(function (n) { num[n] = (num[n] || 0) + 1; }); });
    var mx = Math.max.apply(null, Object.keys(by).map(function (k) { return by[k]; }));
    var topNum = Object.keys(num).sort(function (a, b) { return num[b] - num[a]; })[0], topFeel = Object.keys(fe).sort(function (a, b) { return fe[b] - fe[a]; })[0];
    $('#stats').innerHTML = '<div class="bars">' + Object.keys(CAT).map(function (k) { return '<div><span>' + CAT[k][0] + '</span><i><b style="width:' + ((by[k] || 0) / mx * 100) + '%;background:' + CAT[k][1] + '"></b></i><em>' + (by[k] || 0) + '</em></div>'; }).join('') + '</div><p class="sm">いちばん多い気持ちは「' + topFeel + '」。' + (topNum ? 'よく見る数字は「' + topNum + '」です。' : '') + '</p>';
  }
  $('#flt').addEventListener('click', function (e) { var b = e.target.closest('.chip'); if (!b) return; filt = b.dataset.f; document.querySelectorAll('#flt .chip').forEach(function (x) { x.classList.toggle('on', x === b); x.setAttribute('aria-pressed', x === b); }); render(); });
  $('#flt').innerHTML = '<button class="chip on" data-f="all" type="button">すべて</button>' + Object.keys(CAT).map(function (k) { return '<button class="chip" data-f="' + k + '" type="button">' + CAT[k][0] + '</button>'; }).join('');
  $('#list').addEventListener('click', function (e) { var b = e.target.closest('.del'); if (!b) return; if (!confirmDel()) return; data = data.filter(function (x) { return x.id !== +b.dataset.id; }); save(data); render(); });
  var pend = 0;
  function confirmDel() { var now = Date.now(); if (now - pend < 3000) { pend = 0; return true; } pend = now; $('#msg').textContent = 'もう一度 × を押すと削除します。'; return false; }
  $('#export').addEventListener('click', function () {
    var txt = data.map(function (x) { return x.d + ' [' + (CAT[x.c] || CAT.other)[0] + '/' + x.f + '] ' + x.w + (x.m ? '\n  → ' + x.m : ''); }).join('\n');
    var a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([txt || '(記録なし)'], { type: 'text/plain' })); a.download = 'synchronicity.txt'; document.body.appendChild(a); a.click(); a.remove();
  });
  render();
})();
