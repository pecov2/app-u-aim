(function () {
  var R = window.RUNES, MZ = window.MZ, $ = function (s) { return document.querySelector(s); };
  R.forEach(function (r) { MZ.icons['r_' + r[0]] = function () { return '<path d="' + r[5] + '" transform="translate(25 10)" fill="none" stroke="#2A2321" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>'; }; });
  function glyph(r, s) { return '<svg viewBox="-4 -4 38 68" width="' + (s || 30) + '" height="' + (s || 30) * 2 + '" aria-hidden="true"><path d="' + r[5] + '" fill="none" stroke="currentColor" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/></svg>'; }
  window.RG = glyph;
  // 一覧(3つのアエット)
  document.addEventListener('DOMContentLoaded', function () {
    var o = ''; [1, 2, 3].forEach(function (a) { o += '<div class="aett"><h3>' + window.AETT[a] + '</h3><div class="row">'; R.filter(function (r) { return r[4] === a; }).forEach(function (r) { o += '<button type="button" class="rn" data-z="' + r[0] + '">' + glyph(r, 26) + '<b>' + r[1] + '</b><span>' + r[3] + '</span></button>'; }); o += '</div></div>'; });
    $('#aetts').innerHTML = o;
    // 引く
    $('#draw').addEventListener('click', function () {
      var n = +$('#cnt').value, pool = R.slice(), out = [];
      for (var i = 0; i < n; i++) out.push(pool.splice(Math.floor(Math.random() * pool.length), 1)[0]);
      var L = n === 1 ? ['今日のルーン'] : ['過去', '現在', '未来'];
      $('#dres').innerHTML = out.map(function (r, i) { return '<div class="dr" data-z="' + r[0] + '"><small>' + L[i] + '</small>' + glyph(r, 40) + '<b>' + r[1] + '</b><span>' + r[6] + '</span></div>'; }).join('');
    });
    // 名前
    var MAP = { a: 'ansuz', b: 'berkano', c: 'kenaz', d: 'dagaz', e: 'ehwaz', f: 'fehu', g: 'gebo', h: 'hagalaz', i: 'isa', j: 'jera', k: 'kenaz', l: 'laguz', m: 'mannaz', n: 'naudiz', o: 'othala', p: 'perthro', q: 'kenaz', r: 'raido', s: 'sowilo', t: 'tiwaz', u: 'uruz', v: 'wunjo', w: 'wunjo', x: 'kenaz', y: 'jera', z: 'algiz' }, BY = {};
    R.forEach(function (r) { BY[r[0]] = r; });
    function write() {
      var v = $('#nm').value.toLowerCase(), o = '', i = 0;
      while (i < v.length) { var two = v.substr(i, 2); var r = two === 'th' ? BY.thurisaz : two === 'ng' ? BY.ingwaz : (v[i] === 'x' ? null : BY[MAP[v[i]]]);
        if (v[i] === 'x') { o += '<span class="nc">' + glyph(BY.kenaz, 22) + glyph(BY.sowilo, 22) + '</span>'; i++; continue; }
        if (r) { o += '<span class="nc" title="' + r[1] + '">' + glyph(r, 22) + '</span>'; i += (two === 'th' || two === 'ng') ? 2 : 1; } else { if (v[i] === ' ') o += '<span class="sp">・</span>'; i++; } }
      $('#nout').innerHTML = o || '<span class="ph">ローマ字で名前を入れてください</span>';
    }
    $('#nm').addEventListener('input', write); write();
  });
})();
