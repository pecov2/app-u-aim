(function () {
  'use strict';
  var $ = function (s) { return document.querySelector(s); }, KEY = 'myon-manifest-v1';
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function load() { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { return {}; } }
  var D = load(); D.w = D.w || []; D.a = D.a || []; D.v = D.v || []; D.g = D.g || {};
  function save() { try { localStorage.setItem(KEY, JSON.stringify(D)); return true; } catch (e) { toast('保存できませんでした(容量がいっぱいか、保存できない設定です)'); return false; } }
  if (!save()) $('#warn').hidden = false;
  function toast(t) { var el = $('#toast'); el.textContent = t; el.classList.add('on'); clearTimeout(toast.t); toast.t = setTimeout(function () { el.classList.remove('on'); }, 2400); }
  function today() { var d = new Date(); return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2); }
  var pend = {};
  function twice(id) { var n = Date.now(); if (pend[id] && n - pend[id] < 3000) { delete pend[id]; return true; } pend[id] = n; toast('もう一度押すと削除します'); return false; }

  // タブ
  function tab(k) { document.querySelectorAll('.tabs button').forEach(function (b) { b.classList.toggle('on', b.dataset.t === k); b.setAttribute('aria-selected', b.dataset.t === k); }); document.querySelectorAll('.pane').forEach(function (p) { p.hidden = p.id !== 'p-' + k; }); }
  $('.tabs').addEventListener('click', function (e) { var b = e.target.closest('[data-t]'); if (b) tab(b.dataset.t); });
  tab('wish');

  // 1. 願い(WOOP)
  $('#wform').addEventListener('submit', function (e) {
    e.preventDefault(); var w = $('#w1').value.trim(); if (!w) { toast('願いを書いてください'); return; }
    D.w.unshift({ id: Date.now(), w: w, o: $('#w2').value.trim(), ob: $('#w3').value.trim(), p: $('#w4').value.trim(), s: $('#w5').value.trim(), dl: $('#w6').value, d: today(), done: false, r: '' });
    save(); this.reset(); renderW(); toast('願いを書きとめました');
  });
  function renderW() {
    $('#wlist').innerHTML = D.w.length ? D.w.map(function (x) {
      return '<li class="' + (x.done ? 'done' : '') + '"><div class="wh"><b>' + esc(x.w) + '</b>' + (x.dl ? '<span class="dl">期限 ' + esc(x.dl.replace(/-/g, '/')) + '</span>' : '') + '</div>' +
        (x.o ? '<p><i>叶ったら</i>' + esc(x.o) + '</p>' : '') + (x.ob ? '<p><i>心の壁</i>' + esc(x.ob) + '</p>' : '') + (x.p ? '<p><i>そのときは</i>' + esc(x.p) + '</p>' : '') + (x.s ? '<p><i>最初の一歩</i>' + esc(x.s) + '</p>' : '') +
        '<div class="wa"><button class="mini" data-done="' + x.id + '" type="button">' + (x.done ? '叶った! ✓' : '叶ったらチェック') + '</button><input class="rf" data-r="' + x.id + '" value="' + esc(x.r) + '" placeholder="ふりかえりのメモ" aria-label="ふりかえりのメモ"><button class="del" data-dw="' + x.id + '" type="button" aria-label="削除">×</button></div></li>';
    }).join('') : '<li class="empty">まだ願いがありません。上のフォームから、ひとつ書いてみましょう。</li>';
  }
  $('#wlist').addEventListener('click', function (e) {
    var b = e.target.closest('[data-done]'); if (b) { D.w.forEach(function (x) { if (x.id === +b.dataset.done) x.done = !x.done; }); save(); renderW(); return; }
    var d = e.target.closest('[data-dw]'); if (d && twice('w' + d.dataset.dw)) { D.w = D.w.filter(function (x) { return x.id !== +d.dataset.dw; }); save(); renderW(); }
  });
  $('#wlist').addEventListener('change', function (e) { var r = e.target.closest('[data-r]'); if (r) { D.w.forEach(function (x) { if (x.id === +r.dataset.r) x.r = r.value; }); save(); toast('メモを保存しました'); } });
  renderW();

  // 2. アファメーション
  var AF = {
    self: ['わたしは、いまのままのわたしを愛しています。', 'わたしは、自分にやさしくしていい。', 'わたしの価値は、何かをなしとげなくても変わらない。', 'わたしは、わたしの心の声を信じます。'],
    money: ['豊かさは、わたしのもとへ自然に流れてきます。', 'わたしは、受けとることを自分にゆるします。', 'わたしは、お金を大切に使い、感謝して手放します。', 'わたしのまわりには、すでにたくさんの豊かさがあります。'],
    work: ['わたしの才能は、誰かの役に立っています。', 'わたしは、楽しみながら成長していきます。', '必要なチャンスは、ちょうどいいときにやってきます。', 'わたしは、一歩ずつ確実に進んでいます。'],
    love: ['わたしは、愛し、愛される存在です。', 'わたしは、人との違いを楽しめます。', 'わたしのまわりには、あたたかい人たちがいます。', 'わたしは、自分を大切にしてくれる人を選びます。'],
    health: ['わたしの体は、毎日わたしを支えてくれています。', 'わたしは、体の声をていねいに聞きます。', '深い呼吸とともに、心と体がゆるんでいきます。', '今日もよく眠り、よく休むことを自分にゆるします。'],
    letgo: ['わたしは、もう必要のないものを手放します。', '過去は過去。わたしはいまを生きています。', 'わたしは、握りしめていた手をそっとひらきます。', 'うまくいかなかったことも、わたしの学びになっています。']
  };
  var AN = { self: '自分を愛する', money: '豊かさ', work: '仕事・夢', love: '人間関係', health: '心と体', letgo: '手放し' }, at = 'self';
  $('#athemes').innerHTML = Object.keys(AF).map(function (k) { return '<button class="chip" type="button" data-a="' + k + '">' + AN[k] + '</button>'; }).join('');
  function renderA() {
    document.querySelectorAll('#athemes .chip').forEach(function (b) { b.classList.toggle('on', b.dataset.a === at); b.setAttribute('aria-pressed', b.dataset.a === at); });
    $('#abank').innerHTML = AF[at].map(function (s) { var on = D.a.indexOf(s) >= 0; return '<li><span>' + s + '</span><button class="mini" type="button" data-s="' + esc(s) + '">' + (on ? '保存済み ✓' : 'お気に入りに追加') + '</button></li>'; }).join('');
    $('#amine').innerHTML = D.a.length ? D.a.map(function (s, i) { return '<li><span>' + esc(s) + '</span><button class="del" data-da="' + i + '" type="button" aria-label="削除">×</button></li>'; }).join('') : '<li class="empty">お気に入りや、自分で作った言葉がここに並びます。</li>';
    $('#atoday').textContent = D.a.length ? D.a[new Date().getDate() % D.a.length] : '「わたしは、今日も自分の歩幅で進んでいきます。」';
  }
  $('#athemes').addEventListener('click', function (e) { var b = e.target.closest('[data-a]'); if (b) { at = b.dataset.a; renderA(); } });
  $('#abank').addEventListener('click', function (e) { var b = e.target.closest('[data-s]'); if (b && D.a.indexOf(b.dataset.s) < 0) { D.a.push(b.dataset.s); save(); renderA(); } });
  $('#amine').addEventListener('click', function (e) { var b = e.target.closest('[data-da]'); if (b && twice('a' + b.dataset.da)) { D.a.splice(+b.dataset.da, 1); save(); renderA(); } });
  $('#aform').addEventListener('submit', function (e) { e.preventDefault(); var t = $('#aown').value.trim(); if (!t) return; D.a.push(t); save(); $('#aown').value = ''; renderA(); toast('あなたの言葉を保存しました'); });
  renderA();

  // 3. ビジョンボード
  var VC = ['#F5D66D', '#F5C2D6', '#CFE1F5', '#B9D19E', '#DCCFF6', '#F8C4A8'], vc = VC[0], vimg = '';
  $('#vcols').innerHTML = VC.map(function (c, i) { return '<button type="button" class="sw' + (i ? '' : ' on') + '" data-c="' + c + '" style="background:' + c + '" aria-label="色 ' + (i + 1) + '"></button>'; }).join('');
  $('#vcols').addEventListener('click', function (e) { var b = e.target.closest('[data-c]'); if (!b) return; vc = b.dataset.c; document.querySelectorAll('#vcols .sw').forEach(function (x) { x.classList.toggle('on', x === b); }); });
  $('#vimg').addEventListener('change', function () {
    var f = this.files && this.files[0]; if (!f) return; var rd = new FileReader();
    rd.onload = function () { var im = new Image(); im.onload = function () { var s = Math.min(1, 420 / Math.max(im.width, im.height)), cv = document.createElement('canvas'); cv.width = Math.round(im.width * s); cv.height = Math.round(im.height * s); cv.getContext('2d').drawImage(im, 0, 0, cv.width, cv.height); vimg = cv.toDataURL('image/jpeg', .72); $('#vprev').innerHTML = '<img src="' + vimg + '" alt="えらんだ画像">'; }; im.src = rd.result; };
    rd.readAsDataURL(f);
  });
  $('#vform').addEventListener('submit', function (e) {
    e.preventDefault(); var t = $('#vtext').value.trim(); if (!t && !vimg) { toast('言葉か画像を入れてください'); return; }
    D.v.push({ id: Date.now(), t: t, c: vc, i: vimg }); if (!save()) { D.v.pop(); return; }
    $('#vtext').value = ''; $('#vimg').value = ''; vimg = ''; $('#vprev').innerHTML = ''; renderV();
  });
  function renderV() {
    $('#board').innerHTML = D.v.length ? D.v.map(function (x) { return '<div class="vc" style="background:' + esc(x.c) + '">' + (x.i ? '<img src="' + x.i + '" alt="">' : '') + (x.t ? '<p>' + esc(x.t) + '</p>' : '') + '<button class="del" data-dv="' + x.id + '" type="button" aria-label="削除">×</button></div>'; }).join('') : '<p class="empty">叶えたい未来をあらわす言葉や写真を、ここに貼っていきましょう。</p>';
  }
  $('#board').addEventListener('click', function (e) { var b = e.target.closest('[data-dv]'); if (b && twice('v' + b.dataset.dv)) { D.v = D.v.filter(function (x) { return x.id !== +b.dataset.dv; }); save(); renderV(); } });
  renderV();

  // 4. 感謝日記
  function renderG() {
    var t = today(), g = D.g[t] || ['', '', ''];
    [0, 1, 2].forEach(function (i) { $('#g' + i).value = g[i] || ''; });
    var days = Object.keys(D.g).filter(function (k) { return D.g[k].some(Boolean); }).sort().reverse(), streak = 0, d = new Date();
    for (;;) { var k = d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2); if (D.g[k] && D.g[k].some(Boolean)) { streak++; d.setDate(d.getDate() - 1); } else if (streak === 0 && k === t) { d.setDate(d.getDate() - 1); } else break; }
    $('#streak').innerHTML = '<b>' + streak + '</b>日つづいています・合計 ' + days.length + '日';
    $('#glist').innerHTML = days.filter(function (k) { return k !== t; }).slice(0, 14).map(function (k) { return '<li><time>' + k.replace(/-/g, '/') + '</time>' + D.g[k].filter(Boolean).map(function (s) { return '<span>' + esc(s) + '</span>'; }).join('') + '</li>'; }).join('');
  }
  $('#gform').addEventListener('submit', function (e) { e.preventDefault(); D.g[today()] = [0, 1, 2].map(function (i) { return $('#g' + i).value.trim(); }); save(); renderG(); toast('今日の感謝を書きとめました'); });
  renderG();

  // 書きだし
  $('#export').addEventListener('click', function () {
    var L = ['■ 願い'].concat(D.w.map(function (x) { return (x.done ? '[叶った] ' : '[ ] ') + x.w + (x.s ? '\n  最初の一歩:' + x.s : '') + (x.r ? '\n  ふりかえり:' + x.r : ''); }), ['', '■ アファメーション'], D.a, ['', '■ ビジョンボード'], D.v.map(function (x) { return '・' + (x.t || '(画像)'); }), ['', '■ 感謝日記'], Object.keys(D.g).sort().map(function (k) { return k + ' ' + D.g[k].filter(Boolean).join(' / '); }));
    var a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([L.join('\n')], { type: 'text/plain' })); a.download = 'manifestation-note.txt'; document.body.appendChild(a); a.click(); a.remove();
  });
})();
