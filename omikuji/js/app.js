(function () {
  'use strict';
  var $ = function (s) { return document.querySelector(s); }, KEY = 'uaim_omikuji_v1';
  var LUCK = [['大吉', 12, 'すべてがよい流れの中にあります。思いきって動くほど、うれしい結果がついてきます。'], ['中吉', 20, '物事は順調に進みます。感謝の気持ちを忘れずにいると、さらに運が開けます。'], ['小吉', 22, '小さな幸せがたくさん見つかる日。足元の喜びを大切に。'], ['吉', 24, 'おだやかで安定した運気。いつもどおりのていねいさが、よい結果につながります。'], ['末吉', 14, 'いまは準備のとき。あとになるほど運が上向いていきます。'], ['凶', 8, 'ここが底で、あとは上がるだけ。慎重に過ごせば、むしろ学びの多い一日に。']];
  // 項目ごとの言葉 [よい運勢向け, ふつう向け, 慎重向け]
  var ITEMS = {
    '願いごと': ['思ったより早く叶いそう', '焦らなければ叶う', '時期を待てば叶う'],
    '恋愛': ['素直な言葉が実を結ぶ', 'ゆっくり育てるとよい', '相手の気持ちを大切に'],
    '仕事': ['積極的に動いて吉', 'ていねいに進めれば順調', '確認をていねいに'],
    '金運': ['うれしい臨時収入あり', '堅実に使えば安定', '大きな買い物は見送って'],
    '学び': ['集中力が高まる', 'こつこつ続けて吉', '基礎を見直すとよい'],
    '待ち人': ['近いうちに来る', '遅れて来る', '来ないが便りあり'],
    '旅行': ['遠出に吉', '近場が楽しい', '計画は余裕をもって'],
    'からだ': ['元気いっぱい', '早寝を心がけて', '無理をせず休んで']
  };
  var COLORS = ['ラベンダー', 'レモンイエロー', 'コーラルピンク', 'ミントグリーン', 'テラコッタ', 'スカイブルー', 'ホワイト', 'ゴールド'];
  var ITEMSL = ['ハンカチ', '手帳', '温かいお茶', '花', '鍵', '本', 'キャンドル', 'スニーカー', 'お守り', '手鏡', 'はちみつ', 'イヤホン'];
  var DIRS = ['北', '北東', '東', '南東', '南', '南西', '西', '北西'];
  var MSG = ['今日は、気になっていた人に連絡してみて。', '朝いちばんに窓をあけて、深呼吸を。', '「ありがとう」を3回、口に出してみて。', '机の上をひとつ片づけると、流れがよくなります。', 'いつもと違う道を歩いてみて。', '好きな音楽を1曲、ゆっくり聴いて。', '空を見上げる時間をつくって。', '小さな約束をひとつ守ってみて。'];
  function today() { var d = new Date(); return d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate(); }
  function rnd(seed) { var h = 2166136261; for (var i = 0; i < seed.length; i++) { h ^= seed.charCodeAt(i); h = Math.imul(h, 16777619); } return function () { h = Math.imul(h ^ (h >>> 15), 2246822507); h = Math.imul(h ^ (h >>> 13), 3266489909); return ((h ^= h >>> 16) >>> 0) / 4294967296; }; }
  var st = { hist: [] }; try { st = JSON.parse(localStorage.getItem(KEY)) || st; } catch (e) {}
  function save() { try { localStorage.setItem(KEY, JSON.stringify(st)); } catch (e) {} }
  function make(seed) {
    var R = rnd(seed), x = R() * 100, acc = 0, li = 0;
    for (var i = 0; i < LUCK.length; i++) { acc += LUCK[i][1]; if (x < acc) { li = i; break; } }
    var tier = li <= 1 ? 0 : li <= 3 ? 1 : 2, items = {};
    Object.keys(ITEMS).forEach(function (k) { var t = Math.max(0, Math.min(2, tier + (R() < .3 ? (R() < .5 ? -1 : 1) : 0))); items[k] = ITEMS[k][t]; });
    return { no: 1 + Math.floor(R() * 99), li: li, items: items, color: COLORS[Math.floor(R() * COLORS.length)], item: ITEMSL[Math.floor(R() * ITEMSL.length)], dir: DIRS[Math.floor(R() * DIRS.length)], msg: MSG[Math.floor(R() * MSG.length)] };
  }
  var KANJI = ['一', '二', '三', '四', '五', '六', '七', '八', '九'];
  function kan(n) { return n < 10 ? KANJI[n - 1] : (n >= 20 ? KANJI[Math.floor(n / 10) - 1] : '') + '十' + (n % 10 ? KANJI[n % 10 - 1] : ''); }
  function show(o) {
    var L = LUCK[o.li];
    $('#res').innerHTML = '<div class="paper"><div class="p-top"><div class="p-luck">' + L[0] + '</div><div><p class="p-no">第' + kan(o.no) + '番</p><p class="p-msg">' + L[2] + '</p><p class="p-msg"><b>今日のひとこと</b> ' + o.msg + '</p></div></div>' +
      '<div class="p-items">' + Object.keys(o.items).map(function (k) { return '<div><b>' + k + '</b>' + o.items[k] + '</div>'; }).join('') + '</div>' +
      '<div class="p-lucky"><span style="--bg:#DCCFF6">ラッキーカラー: ' + o.color + '</span><span style="--bg:#F8E27F">ラッキーアイテム: ' + o.item + '</span><span style="--bg:#C9DCB4">吉方位: ' + o.dir + '</span></div>' +
      '<div class="p-acts"><button class="btn btn-ghost" id="copy">結果をコピー</button></div><p class="msg" id="msg"></p></div>';
    $('#res').hidden = false;
    $('#copy').onclick = function () { var t = '今日のMyonおみくじは「' + L[0] + '」。' + o.msg + '\n' + location.origin + location.pathname; (navigator.clipboard ? navigator.clipboard.writeText(t) : Promise.reject()).then(function () { $('#msg').textContent = 'コピーしました。'; }, function () { window.prompt('この文をコピーしてください', t); }); };
  }
  function renderHist() {
    if (!st.hist.length) return; $('#hist').hidden = false;
    $('#hl').innerHTML = st.hist.slice(0, 14).map(function (h) { return '<li>' + h.d.replace(/^\d+-/, '').replace('-', '/') + '<b>' + LUCK[h.li][0] + '</b></li>'; }).join('');
  }
  function state() {
    var done = st.last && st.last.d === today();
    $('#draw').textContent = done ? '今日のおみくじを見る' : 'おみくじを引く →';
    $('#state').textContent = done ? '今日はもう引きました。また明日どうぞ。' : '';
  }
  // みくじ筒の絵
  $('#tube').innerHTML = '<g class="tb"><g class="stick"><rect x="186" y="60" width="28" height="120" rx="6" fill="#F4EBD5" stroke="#2A2321" stroke-width="4"/><text x="200" y="110" text-anchor="middle" font-size="18" font-weight="900" fill="#E5502E" font-family="sans-serif">吉</text></g>' +
    '<path d="M120 150h160l-14 180H134Z" fill="#E5502E" stroke="#2A2321" stroke-width="5" stroke-linejoin="round"/><path d="M128 150h144" stroke="#2A2321" stroke-width="5"/><rect x="164" y="190" width="72" height="100" rx="8" fill="#FFFDF6" stroke="#2A2321" stroke-width="4"/>' +
    '<text x="200" y="232" text-anchor="middle" font-size="26" font-weight="900" fill="#2A2321" font-family="sans-serif">御</text><text x="200" y="268" text-anchor="middle" font-size="26" font-weight="900" fill="#2A2321" font-family="sans-serif">籤</text></g>' +
    [[70, 90, 12], [330, 110, 10], [90, 300, 9], [320, 300, 11]].map(function (s) { return '<circle class="tw" cx="' + s[0] + '" cy="' + s[1] + '" r="' + s[2] / 2 + '" fill="#F5D66D" stroke="#2A2321" stroke-width="2"/>'; }).join('');
  var reduce = false;
  $('#draw').onclick = function () {
    if (st.last && st.last.d === today()) { show(st.last.o); $('#res').scrollIntoView({ behavior: 'smooth' }); return; }
    var h = document.querySelector('.hero'); h.classList.add('shake'); $('#draw').disabled = true;
    setTimeout(function () {
      h.classList.remove('shake'); h.classList.add('out');
      var o = make(today() + ':' + Math.random());
      st.last = { d: today(), o: o }; st.hist.unshift({ d: today(), li: o.li }); save();
      setTimeout(function () { show(o); state(); renderHist(); $('#draw').disabled = false; $('#res').scrollIntoView({ behavior: 'smooth', block: 'start' }); }, reduce ? 0 : 600);
    }, reduce ? 0 : 1100);
  };
  state(); renderHist();
})();
