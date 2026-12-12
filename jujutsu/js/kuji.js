(function () {
  var K = window.KUJI, svg = document.getElementById('kg'), btn = document.getElementById('kbtn'), w = document.getElementById('kword'), t = null;
  // 横・縦を交互に、横5本・縦4本
  var L = []; for (var i = 0; i < 9; i++) { if (i % 2 === 0) { var r = i / 2; L.push('M30 ' + (40 + r * 40) + 'H250'); } else { var c = (i - 1) / 2; L.push('M' + (70 + c * 47) + ' 20V220'); } }
  svg.innerHTML = '<rect x="0" y="0" width="280" height="240" rx="18" fill="#2A2321"/>' + L.map(function (d, i) { return '<path id="kl' + i + '" d="' + d + '" stroke="#F5E6C4" stroke-width="5" stroke-linecap="round" pathLength="1" stroke-dasharray="1" stroke-dashoffset="1"/>'; }).join('');
  function reset() { for (var i = 0; i < 9; i++) document.getElementById('kl' + i).style.strokeDashoffset = 1; w.textContent = '　'; }
  btn.addEventListener('click', function () {
    clearInterval(t); reset(); var i = 0, rm = false;
    t = setInterval(function () { var p = document.getElementById('kl' + i); p.style.transition = rm ? 'none' : 'stroke-dashoffset .4s'; p.style.strokeDashoffset = 0; w.textContent = K[i]; i++; if (i >= 9) clearInterval(t); }, rm ? 60 : 600);
  });
  reset();
})();
