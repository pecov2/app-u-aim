(function () {
  var E = window.EGS, box = document.getElementById('egs'), out = document.getElementById('egsr');
  box.innerHTML = E.map(function (e, i) { var h = 140 - i * 6; return '<button type="button" class="eg" data-i="' + i + '" style="--h:' + Math.max(h, 0) + '"><span>' + (i + 1) + '</span>' + e + '</button>'; }).join('');
  box.addEventListener('click', function (ev) {
    var b = ev.target.closest('.eg'); if (!b) return; var i = +b.dataset.i;
    box.querySelectorAll('.eg').forEach(function (x) { x.classList.toggle('on', +x.dataset.i === i); x.classList.toggle('next', +x.dataset.i === i - 1); x.setAttribute('aria-pressed', +x.dataset.i === i); });
    out.innerHTML = i === 0 ? '<p>いまのあなたは、いちばん上の段階。その気分を、ゆっくり味わってください。</p>' : '<p>いまは <b>「' + E[i] + '」</b>。<br>めざすのは、すぐ上の <b>「' + E[i - 1] + '」</b>。喜びまで一足とびでなくていい。ほんの少しだけ気分が軽くなる考えを、探してみましょう。</p>' + (i >= 19 ? '<p class="care">つらい気持ちが長く続いているときは、ひとりで抱えこまず、信頼できる人や、医療機関、こころの相談窓口に話してみてください。</p>' : '');
  });
})();
