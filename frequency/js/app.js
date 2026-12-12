(function () {
  'use strict';
  var $ = function (s) { return document.querySelector(s); }, K = '#2A2321';
  // ソルフェジオ周波数 [Hz, 呼び名, スピリチュアルな解釈, 対応するとされるチャクラ, 色]
  var S = [
    [174, '土台', '体と心に安心感をもたらす、とされる音。', '—', '#8A5A3C'],
    [285, '再生', 'エネルギーの場を整える、とされる音。', '—', '#B9A27A'],
    [396, '解放', '罪悪感や恐れを手放す、とされる音。', '第1チャクラ', '#E5502E'],
    [417, '変化', '過去を手放し、変化を後押しする、とされる音。', '第2チャクラ', '#F2A33A'],
    [528, '愛', '「愛の周波数」と呼ばれ、心を調和させる、とされる音。', '第3チャクラ', '#F5D66D'],
    [639, 'つながり', '人間関係の調和をもたらす、とされる音。', '第4チャクラ', '#7FA05B'],
    [741, '表現', '自己表現や浄化をうながす、とされる音。', '第5チャクラ', '#3C64C8'],
    [852, '直感', '直感や内なる気づきを高める、とされる音。', '第6チャクラ', '#5B5690'],
    [963, '一体', '高い意識とのつながりをもたらす、とされる音。', '第7チャクラ', '#9B6FC4']
  ];
  var ctx = null, osc = null, osc2 = null, gain = null, an = null, cur = 0, raf = 0;
  function ensure() {
    if (!ctx) { var AC = window.AudioContext || window.webkitAudioContext; if (!AC) return false; ctx = new AC(); gain = ctx.createGain(); gain.gain.value = 0; an = ctx.createAnalyser(); an.fftSize = 2048; gain.connect(an); an.connect(ctx.destination); }
    if (ctx.state === 'suspended') ctx.resume();
    return true;
  }
  function vol() { return (+$('#vol').value) / 100 * 0.25; }
  function stop() {
    if (!ctx || !osc) return;
    var t = ctx.currentTime; gain.gain.cancelScheduledValues(t); gain.gain.setTargetAtTime(0, t, 0.08);
    var o1 = osc, o2 = osc2; setTimeout(function () { try { o1.stop(); if (o2) o2.stop(); } catch (e) {} }, 400);
    osc = osc2 = null; cur = 0; ui();
  }
  function play(hz, beat) {
    if (!ensure()) { $('#now').textContent = 'このブラウザでは音を鳴らせません。'; return; }
    if (osc) { var o1 = osc, o2 = osc2; gain.gain.setTargetAtTime(0, ctx.currentTime, 0.05); setTimeout(function () { try { o1.stop(); if (o2) o2.stop(); } catch (e) {} }, 250); }
    var t = ctx.currentTime + (osc ? 0.25 : 0);
    if (beat) {
      var m = ctx.createChannelMerger(2);
      osc = ctx.createOscillator(); osc.frequency.value = hz; osc2 = ctx.createOscillator(); osc2.frequency.value = hz + beat;
      osc.connect(m, 0, 0); osc2.connect(m, 0, 1); m.connect(gain); osc.start(t); osc2.start(t);
    } else { osc = ctx.createOscillator(); osc.type = 'sine'; osc.frequency.value = hz; osc.connect(gain); osc.start(t); osc2 = null; }
    gain.gain.setTargetAtTime(vol(), t, 0.15); cur = hz; ui(beat); draw();
  }
  function ui(beat) {
    document.querySelectorAll('#sol button').forEach(function (b) { b.classList.toggle('on', +b.dataset.hz === cur && !beat); });
    $('#now').textContent = cur ? (beat ? '左 ' + cur + 'Hz/右 ' + (cur + beat) + 'Hz(差 ' + beat + 'Hz)を再生中' : cur + 'Hz を再生中') : '停止中';
    $('#stop').disabled = !cur;
  }
  function draw() {
    cancelAnimationFrame(raf);
    var cv = $('#scope'), g = cv.getContext('2d'), buf = new Float32Array(an.fftSize);
    (function loop() {
      var w = cv.width, h = cv.height; g.clearRect(0, 0, w, h); g.fillStyle = '#33305A'; g.fillRect(0, 0, w, h);
      g.strokeStyle = 'rgba(255,255,255,.15)'; g.beginPath(); g.moveTo(0, h / 2); g.lineTo(w, h / 2); g.stroke();
      an.getFloatTimeDomainData(buf);
      var st = 0; for (var i = 1; i < buf.length / 2; i++) if (buf[i - 1] < 0 && buf[i] >= 0) { st = i; break; }
      g.strokeStyle = '#F5D66D'; g.lineWidth = 3; g.beginPath();
      for (var x = 0; x < w; x++) { var v = buf[st + Math.floor(x * 0.5)] || 0; var y = h / 2 - v / 0.25 * h * 0.4; if (x) g.lineTo(x, y); else g.moveTo(x, y); }
      g.stroke(); if (cur) raf = requestAnimationFrame(loop);
    })();
  }
  $('#sol').innerHTML = S.map(function (s) { return '<button type="button" data-hz="' + s[0] + '" style="--c:' + s[4] + '"><b>' + s[0] + '<small>Hz</small></b><span>' + s[1] + '</span></button>'; }).join('');
  $('#sol').addEventListener('click', function (e) {
    var b = e.target.closest('[data-hz]'); if (!b) return; var hz = +b.dataset.hz;
    if (cur === hz) { stop(); return; } play(hz);
    var s = S.filter(function (x) { return x[0] === hz; })[0];
    $('#sinfo').innerHTML = '<h3 style="--c:' + s[4] + '">' + s[0] + 'Hz ― ' + s[1] + '</h3><p><b>スピリチュアルな解釈:</b>' + s[2] + '(対応するとされるチャクラ:' + s[3] + ')</p><p><b>物理的には:</b>1秒間に' + s[0] + '回ふるえる、なめらかな正弦波の音です。ピアノの音でいうと' + noteName(s[0]) + 'あたりの高さです。</p>';
  });
  function noteName(hz) { var n = Math.round(12 * Math.log2(hz / 440)) + 57, names = ['ド', 'ド#', 'レ', 'レ#', 'ミ', 'ファ', 'ファ#', 'ソ', 'ソ#', 'ラ', 'ラ#', 'シ'], oct = Math.floor(n / 12); return names[n % 12] + '(第' + oct + 'オクターブ)'; }
  $('#stop').addEventListener('click', stop);
  $('#vol').addEventListener('input', function () { if (gain && cur) gain.gain.setTargetAtTime(vol(), ctx.currentTime, 0.05); });
  $('#free').addEventListener('input', function () { $('#freev').textContent = this.value + 'Hz'; if (cur && !osc2) osc.frequency.setTargetAtTime(+this.value, ctx.currentTime, 0.02), cur = +this.value, ui(); });
  $('#freeplay').addEventListener('click', function () { play(+$('#free').value); });
  $('#a440').addEventListener('click', function () { play(440); });
  $('#a432').addEventListener('click', function () { play(432); });
  $('#binau').addEventListener('click', function () { play(200, +$('#beat').value); });
  document.addEventListener('visibilitychange', function () { if (document.hidden) stop(); });
  ui();
})();
