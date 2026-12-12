(function () {
  'use strict';
  var K = '#2A2321', el = document.getElementById('gtree'); if (!el) return;
  // [id, 表示名, x, y, 色]
  var N = [['chaos', 'カオス', 480, 30, '#33305A'], ['gaia', 'ガイア', 400, 100, '#7FA05B'], ['ouranos', 'ウラノス', 560, 100, '#3C64C8'],
    ['kronos', 'クロノス', 330, 190, '#6E6258'], ['rhea', 'レア', 470, 190, '#B9D19E'], ['prometheus', 'プロメテウス', 640, 190, '#F2A33A'], ['atlas', 'アトラス', 790, 190, '#B8B8B8'], ['aphrodite', 'アフロディテ', 150, 190, '#F5C2D6'],
    ['hestia', 'ヘスティア', 70, 290, '#F8C4A8'], ['demeter', 'デメテル', 200, 290, '#B9D19E'], ['hera', 'ヘラ', 330, 290, '#9B6FC4'], ['zeus', 'ゼウス', 460, 290, '#F5D66D'], ['poseidon', 'ポセイドン', 600, 290, '#7FA9D9'], ['hades', 'ハデス', 740, 290, '#5B5690'],
    ['persephone', 'ペルセポネ', 70, 400, '#F5C2D6'], ['athena', 'アテナ', 190, 400, '#7FA05B'], ['ares', 'アレス', 300, 400, '#E5502E'], ['hephaistos', 'ヘパイストス', 410, 400, '#8A5A3C'], ['apollon', 'アポロン', 530, 400, '#F2A33A'], ['artemis', 'アルテミス', 640, 400, '#DDEBF5'], ['hermes', 'ヘルメス', 750, 400, '#CFE1F5'], ['dionysos', 'ディオニュソス', 860, 400, '#9B6FC4'],
    ['heracles', 'ヘラクレス', 560, 490, '#E5502E'], ['perseus', 'ペルセウス', 700, 490, '#7FA9D9'], ['eros', 'エロス', 150, 490, '#F5C2D6']];
  var P = {}; N.forEach(function (n) { P[n[0]] = n; });
  // [親, 子, 線の種類]
  var L = [['chaos', 'gaia'], ['gaia', 'ouranos', 'm'], ['gaia', 'kronos'], ['ouranos', 'kronos'], ['gaia', 'rhea'], ['ouranos', 'rhea'], ['ouranos', 'aphrodite', 'd'], ['kronos', 'rhea', 'm'],
    ['rhea', 'hestia'], ['rhea', 'demeter'], ['rhea', 'hera'], ['rhea', 'zeus'], ['rhea', 'poseidon'], ['rhea', 'hades'], ['zeus', 'hera', 'm'],
    ['demeter', 'persephone'], ['zeus', 'persephone'], ['zeus', 'athena'], ['hera', 'ares'], ['zeus', 'ares'], ['hera', 'hephaistos'], ['zeus', 'apollon'], ['zeus', 'artemis'], ['zeus', 'hermes'], ['zeus', 'dionysos'], ['zeus', 'heracles'], ['zeus', 'perseus'], ['aphrodite', 'eros'], ['hades', 'persephone', 'm']];
  var o = '';
  L.forEach(function (l) {
    var a = P[l[0]], b = P[l[1]];
    if (l[2] === 'm') o += '<line x1="' + a[2] + '" y1="' + a[3] + '" x2="' + b[2] + '" y2="' + b[3] + '" stroke="#E5502E" stroke-width="2.5" stroke-dasharray="2 5" stroke-linecap="round"/>';
    else o += '<path d="M' + a[2] + ' ' + (a[3] + 18) + 'C' + a[2] + ' ' + ((a[3] + b[3]) / 2) + ' ' + b[2] + ' ' + ((a[3] + b[3]) / 2) + ' ' + b[2] + ' ' + (b[3] - 18) + '" fill="none" stroke="' + K + '" stroke-width="1.6" opacity="' + (l[2] === 'd' ? .35 : .5) + '"' + (l[2] === 'd' ? ' stroke-dasharray="4 4"' : '') + '/>';
  });
  N.forEach(function (n) {
    var w = n[1].length * 14 + 22;
    o += '<g class="g" data-z="' + n[0] + '" tabindex="0" role="button" aria-label="' + n[1] + '"><rect x="' + (n[2] - w / 2) + '" y="' + (n[3] - 17) + '" width="' + w + '" height="34" rx="17" fill="' + n[4] + '" stroke="' + K + '" stroke-width="2.5"/><text x="' + n[2] + '" y="' + (n[3] + 5) + '" text-anchor="middle" font-size="14" font-weight="900" fill="' + (/^#(33|5B|3C|6E|8A|E5)/.test(n[4]) ? '#fff' : K) + '">' + n[1] + '</text></g>';
  });
  o += '<g font-size="12" font-weight="700" fill="#8B7F78"><text x="20" y="560"><tspan fill="#E5502E">‥‥</tspan> 夫婦  ― 親子  - - - ウラノスから生まれた(海の泡より)</text></g>';
  el.innerHTML = o;
})();
