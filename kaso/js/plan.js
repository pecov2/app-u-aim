(function () {
  var D = window.DIRS, R = window.ROOMS, RU = window.RULE, $ = function (s) { return document.querySelector(s); };
  var opts = Object.keys(R).map(function (k) { return '<option value="' + k + '">' + R[k] + '</option>'; }).join('');
  $('#plan').innerHTML = D.map(function (d) { return '<label class="cell c-' + d[0] + '"><span>' + d[1] + '</span><select data-d="' + d[0] + '" aria-label="' + d[1] + 'の部屋">' + opts + '</select></label>'; }).join('');
  var def = { se: 'genkan', e: 'daidokoro', n: 'shinshitsu', s: 'ima', ne: 'toilet' };
  Object.keys(def).forEach(function (k) { $('select[data-d="' + k + '"]').value = def[k]; });
  function judge() {
    var out = [], good = 0, warn = 0;
    document.querySelectorAll('#plan select').forEach(function (s) {
      var r = s.value, d = s.dataset.d, cell = s.parentNode; cell.className = 'cell c-' + d; if (!r) return;
      var ru = RU[r], name = D.filter(function (x) { return x[0] === d; })[0][1];
      if (ru[1].indexOf(d) >= 0) { cell.classList.add('ng'); warn++; out.push('<li class="w"><b>△ ' + name + 'の' + R[r] + '</b>' + ru[3] + '</li>'); }
      else if (ru[0].indexOf(d) >= 0) { cell.classList.add('ok'); good++; out.push('<li class="g"><b>◎ ' + name + 'の' + R[r] + '</b>' + ru[2] + '</li>'); }
      else { out.push('<li><b>○ ' + name + 'の' + R[r] + '</b>とくに問題のない配置です。</li>'); }
    });
    $('#pres').innerHTML = '<p class="sum">◎ ' + good + ' ・ △ ' + warn + '</p><ul>' + out.join('') + '</ul>' + (warn ? '<p class="tip">△の配置でも、清潔と換気、明るさを保つことで、昔から「障りをやわらげる」とされてきました。家相は、暮らしを見直すきっかけとして楽しんでください。</p>' : '');
  }
  $('#plan').addEventListener('change', judge); judge();
})();
