(function () {
  'use strict';
  var $ = function (s) { return document.querySelector(s); }, KEY = 'uaim_breath_v1';
  // [名前, 説明, [[ラベル, 秒, 目標の大きさ], ...]]
  var PAT = [
    ['ボックス呼吸', '4秒吸う → 4秒止める → 4秒吐く → 4秒止める。集中したいときに。', [['吸って', 4, 1], ['止めて', 4, 1], ['吐いて', 4, .42], ['止めて', 4, .42]]],
    ['4-7-8呼吸', '4秒吸う → 7秒止める → 8秒吐く。寝る前のリラックスに。', [['吸って', 4, 1], ['止めて', 7, 1], ['吐いて', 8, .42]]],
    ['5秒呼吸', '5秒吸って、5秒吐く。いちばん気軽に続けられるリズム。', [['吸って', 5, 1], ['吐いて', 5, .42]]]
  ];
  var DUR = [1, 3, 5, 10];
  var st = { p: 0, d: 1 }; try { st = JSON.parse(localStorage.getItem(KEY)) || st; } catch (e) {}
  function chips(el, list, cur, f) { el.innerHTML = list.map(function (x, i) { return '<button class="chip' + (i === cur ? ' on' : '') + '" role="radio" aria-checked="' + (i === cur) + '" data-i="' + i + '">' + f(x) + '</button>'; }).join(''); }
  function draw() { chips($('#pat'), PAT, st.p, function (x) { return x[0]; }); chips($('#dur'), DUR, st.d, function (x) { return x + '分'; }); $('#pd').textContent = PAT[st.p][1]; try { localStorage.setItem(KEY, JSON.stringify(st)); } catch (e) {} }
  $('#pat').onclick = function (e) { var b = e.target.closest('.chip'); if (!b || run) return; st.p = +b.dataset.i; draw(); };
  $('#dur').onclick = function (e) { var b = e.target.closest('.chip'); if (!b || run) return; st.d = +b.dataset.i; draw(); };
  draw();
  var ac = null;
  function chime(f) {
    if (!$('#snd').checked) return;
    try { ac = ac || new (window.AudioContext || window.webkitAudioContext)(); var o = ac.createOscillator(), g = ac.createGain(), t = ac.currentTime; o.type = 'sine'; o.frequency.value = f; g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(.18, t + .03); g.gain.exponentialRampToValueAtTime(.001, t + 1.4); o.connect(g).connect(ac.destination); o.start(t); o.stop(t + 1.5); } catch (e) {}
  }
  var run = false, timer = null, endAt = 0, ball = $('#ball');
  function fmt(s) { s = Math.max(0, Math.ceil(s)); return Math.floor(s / 60) + ':' + ('0' + s % 60).slice(-2); }
  function stop(done) {
    run = false; clearTimeout(timer); clearInterval(tick);
    ball.style.transition = 'transform 1.2s ease'; ball.style.transform = 'scale(.42)';
    $('#ph').textContent = done ? 'おつかれさま' : 'はじめる'; $('#ct').textContent = ''; $('#left').textContent = ''; $('#go').textContent = done ? 'もう一度' : 'スタート';
    if (done) chime(523);
  }
  var tick;
  function phase(i) {
    if (!run) return;
    var steps = PAT[st.p][2], s = steps[i % steps.length];
    if (Date.now() + s[1] * 500 > endAt && i % steps.length === 0) { stop(true); return; }
    $('#ph').textContent = s[0]; ball.style.transition = 'transform ' + s[1] + 's ease-in-out'; ball.style.transform = 'scale(' + s[2] + ')';
    chime(s[0] === '吸って' ? 440 : s[0] === '吐いて' ? 330 : 392);
    var n = s[1]; $('#ct').textContent = n;
    var iv = setInterval(function () { n--; if (n > 0 && run) $('#ct').textContent = n; else clearInterval(iv); }, 1000);
    timer = setTimeout(function () { phase(i + 1); }, s[1] * 1000);
  }
  $('#go').onclick = function () {
    if (run) { stop(false); return; }
    run = true; endAt = Date.now() + DUR[st.d] * 60000; $('#go').textContent = 'やめる';
    try { ac = ac || new (window.AudioContext || window.webkitAudioContext)(); ac.resume(); } catch (e) {}
    $('#left').textContent = fmt(DUR[st.d] * 60);
    tick = setInterval(function () { $('#left').textContent = fmt((endAt - Date.now()) / 1000); }, 500);
    $('#ph').textContent = '準備して'; $('#ct').textContent = '';
    timer = setTimeout(function () { phase(0); }, 1500);
  };
  document.addEventListener('visibilitychange', function () { if (document.hidden && run) stop(false); });
})();
