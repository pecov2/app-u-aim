(function () {
  'use strict';
  var $ = function (s) { return document.querySelector(s); }, C = window.CHAKRA, K = '#2A2321';
  var sel = 3;
  function lotus(n, col, size) {   // 花びらの模様
    var p = Math.min(n, 16), o = '', r = size * .3;
    for (var i = 0; i < p; i++) o += '<ellipse cx="0" cy="' + (-size * .38) + '" rx="' + (size * Math.min(.14, .9 / p)) + '" ry="' + size * .16 + '" fill="' + col + '" fill-opacity=".55" stroke="' + K + '" stroke-width="2" transform="rotate(' + i * 360 / p + ')"/>';
    if (n === 1000) for (var j = 0; j < 24; j++) o += '<ellipse cx="0" cy="' + (-size * .3) + '" rx="' + size * .05 + '" ry="' + size * .12 + '" fill="#fff" fill-opacity=".6" transform="rotate(' + (j * 15 + 7) + ')"/>';
    return o + '<circle r="' + r + '" fill="' + col + '" stroke="' + K + '" stroke-width="3"/>';
  }
  function bodySVG() {
    var o = '<defs><radialGradient id="gl"><stop offset="0" stop-color="#fff" stop-opacity=".9"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient></defs>';
    // 座って瞑想する人(結跏趺坐)
    o += '<g fill="#5B5690" stroke="#F5D66D" stroke-width="3" stroke-linejoin="round" stroke-linecap="round">' +
      '<path d="M40 318c0-34 40-48 110-48s110 14 110 48c0 14-30 22-110 22S40 332 40 318Z"/>' +
      '<path d="M150 112c-40 0-62 18-64 52l-4 46c-4 26 4 50 20 66h96c16-16 24-40 20-66l-4-46c-2-34-24-52-64-52Z"/>' +
      '<path d="M88 150c-14 30-24 76-26 118M212 150c14 30 24 76 26 118"/>' +
      '<path d="M138 98h24v18h-24Z"/><circle cx="150" cy="68" r="38"/></g>' +
      '<circle cx="62" cy="282" r="12" fill="#5B5690" stroke="#F5D66D" stroke-width="3"/><circle cx="238" cy="282" r="12" fill="#5B5690" stroke="#F5D66D" stroke-width="3"/>' +
      '<path d="M132 78q6 4 12 0M156 78q6 4 12 0" fill="none" stroke="#F5D66D" stroke-width="2.5" stroke-linecap="round"/>';
    o += '<path d="M150 30V290" stroke="#F5D66D" stroke-width="2" stroke-dasharray="3 6" opacity=".6"/>';
    C.forEach(function (c, i) {
      var on = i === sel, y = c[13];
      o += '<g class="nd" data-i="' + i + '" tabindex="0" role="button" aria-label="' + c[0] + ' ' + c[1] + '" aria-pressed="' + on + '"><circle class="glow" cx="150" cy="' + y + '" r="' + (on ? 30 : 18) + '" fill="' + c[4] + '" opacity="' + (on ? .45 : .25) + '"/><circle class="ring" cx="150" cy="' + y + '" r="' + (on ? 15 : 11) + '" fill="' + c[4] + '" stroke="' + (on ? '#fff' : K) + '" stroke-width="3"/></g>';
    });
    $('#body').innerHTML = o;
  }
  function info(scroll) {
    var c = C[sel], light = sel === 2;
    $('#info').innerHTML = '<div class="card3" style="--bg:' + c[4] + ';--fg:' + (light ? K : '#fff') + '"><svg viewBox="-100 -100 200 200" aria-hidden="true">' + lotus(c[8], '#fff', 160) + '<text y="10" text-anchor="middle" font-size="24" font-weight="900" fill="' + K + '">' + c[7].split('(')[0] + '</text></svg><p class="no">Chakra ' + (sel + 1) + '</p><h2>' + c[1] + '</h2><p class="sk">' + c[0] + '・' + c[2] + '</p></div>' +
      '<div class="ib"><div class="facts"><div><b>位置</b><span>' + c[3] + '</span></div><div><b>色</b><span>' + c[5] + '</span></div><div><b>元素</b><span>' + c[6] + '</span></div><div><b>種字(ビージャ)</b><span>' + c[7] + '</span></div><div><b>花びら</b><span>' + c[8] + '枚</span></div><div><b>テーマ</b><span>' + c[9][0] + '</span></div></div>' +
      '<div class="th">' + c[9].map(function (t) { return '<span>' + t + '</span>'; }).join('') + '</div>' +
      '<h3><span class="en">Meaning</span>伝統的な意味</h3><p>' + c[10] + '</p><h3><span class="en">Meditation</span>瞑想のしかた</h3><p>' + c[11] + '</p><p class="aff" style="--c:' + c[4] + '">「' + c[12] + '」</p></div>';
    [].forEach.call(document.querySelectorAll('#pick .chip'), function (b) { var on = +b.dataset.i === sel; b.classList.toggle('on', on); b.setAttribute('aria-pressed', on); });
    if (scroll) $('#info').scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
  function pick(i, scroll) { sel = i; bodySVG(); info(scroll); }
  $('#pick').innerHTML = C.map(function (c, i) { return '<button class="chip" data-i="' + i + '" aria-pressed="false" style="border-left:6px solid ' + c[4] + '">' + (i + 1) + ' ' + c[1] + '</button>'; }).join('');
  $('#pick').onclick = function (e) { var b = e.target.closest('.chip'); if (b) pick(+b.dataset.i, true); };
  $('#body').addEventListener('click', function (e) { var g = e.target.closest('.nd'); if (g) pick(+g.dataset.i, false); });
  $('#body').addEventListener('keydown', function (e) { var g = e.target.closest('.nd'); if (g && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); pick(+g.dataset.i, false); var n = document.querySelector('#body .nd[data-i="' + sel + '"]'); if (n) n.focus(); } });
  pick(3, false);
  /* 早見表 */
  $('#tbl').innerHTML = C.map(function (c, i) { return '<button class="tr2" data-i="' + i + '" style="--c:' + c[4] + '"><i>' + (i + 1) + '</i><span><b>' + c[1] + '</b><small>' + c[0] + '</small></span><span>' + c[3] + '</span><span class="h">' + c[5] + '・' + c[6] + '</span><span class="h">' + c[7] + '</span><span class="h">' + c[9].join('・') + '</span></button>'; }).join('');
  $('#tbl').onclick = function (e) { var b = e.target.closest('.tr2'); if (b) pick(+b.dataset.i, true); };
  /* めぐる瞑想 */
  var DUR = [30, 60, 120], du = 1, run = false, step = -1, tmr = null, ac = null;
  $('#dur').innerHTML = DUR.map(function (d, i) { return '<button class="chip' + (i === du ? ' on' : '') + '" data-i="' + i + '">' + (d < 60 ? d + '秒' : d / 60 + '分') + '</button>'; }).join('');
  $('#dur').onclick = function (e) { var b = e.target.closest('.chip'); if (!b || run) return; du = +b.dataset.i; [].forEach.call(document.querySelectorAll('#dur .chip'), function (c) { c.classList.toggle('on', c === b); }); };
  function bell(f) { if (!$('#snd').checked) return; try { ac = ac || new (window.AudioContext || window.webkitAudioContext)(); var o = ac.createOscillator(), g = ac.createGain(), t = ac.currentTime; o.type = 'sine'; o.frequency.value = f; g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(.16, t + .03); g.gain.exponentialRampToValueAtTime(.001, t + 3); o.connect(g).connect(ac.destination); o.start(t); o.stop(t + 3.1); } catch (e) {} }
  var FREQ = [256, 288, 320, 341, 384, 427, 480];
  function next() {
    step++;
    if (step >= C.length) { stop(true); return; }
    var c = C[step]; pick(step, false);
    $('#orb').style.setProperty('--oc', c[4]); $('#ol').textContent = c[7].split('(')[0];
    $('#mn').textContent = (step + 1) + '. ' + c[1] + '(' + c[3] + ')'; $('#mt').textContent = c[11];
    bell(FREQ[step]);
    tmr = setTimeout(next, DUR[du] * 1000);
  }
  function stop(done) { run = false; clearTimeout(tmr); step = -1; $('#orb').classList.remove('run'); $('#go').textContent = done ? 'もう一度' : 'スタート'; $('#mn').textContent = done ? 'おつかれさまでした。' : 'はじめる準備ができたら、スタートを押してください。'; $('#mt').textContent = done ? 'ゆっくり目をあけて、体の感覚をたしかめてから、動きだしましょう。' : ''; $('#ol').textContent = done ? '' : ''; if (done) bell(512); }
  $('#go').onclick = function () { if (run) { stop(false); return; } run = true; $('#go').textContent = 'やめる'; $('#orb').classList.add('run'); try { ac = ac || new (window.AudioContext || window.webkitAudioContext)(); ac.resume(); } catch (e) {} next(); };
  document.addEventListener('visibilitychange', function () { if (document.hidden && run) stop(false); });
})();
