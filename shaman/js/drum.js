(function () {
  var ctx = null, timer = null, btn = document.getElementById('dbtn'), sp = document.getElementById('dspd'), vis = document.getElementById('dvis'), next = 0;
  function hit(t) { var o = ctx.createOscillator(), g = ctx.createGain(); o.type = 'sine'; o.frequency.setValueAtTime(110, t); o.frequency.exponentialRampToValueAtTime(48, t + .25); g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(.7, t + .01); g.gain.exponentialRampToValueAtTime(.0001, t + .4); o.connect(g); g.connect(ctx.destination); o.start(t); o.stop(t + .45); setTimeout(function () { vis.classList.remove('beat'); void vis.offsetWidth; vis.classList.add('beat'); }, Math.max(0, (t - ctx.currentTime) * 1000)); }
  function loop() { var iv = 1 / +sp.value; while (next < ctx.currentTime + .2) { hit(next); next += iv; } }
  btn.addEventListener('click', function () {
    if (timer) { clearInterval(timer); timer = null; btn.textContent = '太鼓を鳴らす'; btn.setAttribute('aria-pressed', 'false'); return; }
    ctx = ctx || new (window.AudioContext || window.webkitAudioContext)(); ctx.resume(); next = ctx.currentTime + .05;
    timer = setInterval(loop, 50); btn.textContent = 'とめる'; btn.setAttribute('aria-pressed', 'true');
  });
  sp.addEventListener('input', function () { document.getElementById('dval').textContent = (+sp.value).toFixed(1); });
})();
