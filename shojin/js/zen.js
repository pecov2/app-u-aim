(function () {
  var D = window.DISH, $ = function (s) { return document.querySelector(s); }, CC = { 白: '#F4F1EA', 黒: '#2A2321', 黄: '#F5D66D', 赤: '#E5502E', 青: '#7FA05B' }, COL = ['白', '黒', '黄', '赤', '青'], MET = ['生', '煮', '焼', '揚', '蒸'];
  $('#dishes').innerHTML = D.map(function (d, i) { return '<label class="dsh"><input type="checkbox" data-i="' + i + '"><span><i style="background:' + CC[d[1]] + '"></i>' + d[0] + '<small>' + d[1] + '・' + d[2] + '</small></span></label>'; }).join('');
  function upd() {
    var sel = [].map.call(document.querySelectorAll('#dishes input:checked'), function (c) { return D[+c.dataset.i]; });
    var hc = COL.map(function (c) { return sel.some(function (d) { return d[1] === c; }); }), hm = MET.map(function (m) { return sel.some(function (d) { return d[2] === m; }); });
    var nc = hc.filter(Boolean).length, nm = hm.filter(Boolean).length;
    $('#zres').innerHTML = '<div class="zr"><b>五色 ' + nc + '/5</b>' + COL.map(function (c, i) { return '<span class="chip' + (hc[i] ? ' on' : '') + (c === '白' ? ' lt' : '') + '" style="--c:' + CC[c] + '">' + c + '</span>'; }).join('') + '</div><div class="zr"><b>五法 ' + nm + '/5</b>' + MET.map(function (m, i) { return '<span class="chip' + (hm[i] ? ' on' : '') + '" style="--c:#C8A27A">' + m + '</span>'; }).join('') + '</div><p class="zmsg">' + (sel.length === 0 ? '料理をえらんで、お膳をととのえてみましょう。' : nc === 5 && nm === 5 ? '五色・五法がそろった、見事なお膳です。' : nc === 5 ? '五色がそろいました。調理法にも変化をつけてみましょう。' : 'あと ' + COL.filter(function (c, i) { return !hc[i]; }).join('・') + ' の色を加えると、五色がそろいます。') + '</p>';
  }
  $('#dishes').addEventListener('change', upd); upd();
})();
