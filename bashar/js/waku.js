(function () {
  var K = 'myon-bashar-v1', $ = function (s) { return document.querySelector(s); }, F = ['w1', 'w2', 'w3'];
  var st = {}; try { st = JSON.parse(localStorage.getItem(K) || '{}'); } catch (e) {}
  F.forEach(function (f) { $('#' + f).value = st[f] || ''; $('#' + f).addEventListener('input', function () { st[f] = this.value; try { localStorage.setItem(K, JSON.stringify(st)); } catch (e) {} }); });
  $('#wgo').addEventListener('click', function () {
    var a = $('#w1').value.trim(), b = $('#w2').value.trim();
    $('#wres').innerHTML = a && b ? '<p class="wr">今日のわたしは、<b>「' + a.replace(/</g, '&lt;') + '」</b>に向かって、<b>「' + b.replace(/</g, '&lt;') + '」</b>をやってみる。<br>結果がどうなっても、それも道の一部。</p>' : '<p class="wr">1と2を書いてみてください。</p>';
  });
})();
