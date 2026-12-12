/* タロットカードの絵(Myon オリジナル)。cardSVG(card) でカード1枚の SVG、backSVG() で裏面 */
(function () {
  'use strict';
  var INK = '#2A2321', Y = '#F5D66D', O = '#E87950', P = '#D985A5', G = '#78966B', C = '#FBF6EA', L = '#C9B6F2', R = '#E5502E', B = '#3C64C8';
  function st(x, y, r, fill) {
    return '<path d="M' + x + ' ' + (y - r) + 'Q' + (x + r * .2) + ' ' + (y - r * .2) + ' ' + (x + r) + ' ' + y + 'Q' + (x + r * .2) + ' ' + (y + r * .2) + ' ' + x + ' ' + (y + r) +
      'Q' + (x - r * .2) + ' ' + (y + r * .2) + ' ' + (x - r) + ' ' + y + 'Q' + (x - r * .2) + ' ' + (y - r * .2) + ' ' + x + ' ' + (y - r) + 'Z" fill="' + (fill || Y) + '" stroke="' + INK + '" stroke-width="2.5" stroke-linejoin="round"/>';
  }
  var S = 'stroke="' + INK + '" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"';
  function face(cx, cy, s) {
    return '<path d="M' + (cx - s * .42) + ' ' + cy + 'q' + s * .14 + ' ' + s * .14 + ' ' + s * .28 + ' 0M' + (cx + s * .14) + ' ' + cy + 'q' + s * .14 + ' ' + s * .14 + ' ' + s * .28 + ' 0" fill="none" ' + S + '/>' +
      '<path d="M' + (cx - s * .2) + ' ' + (cy + s * .3) + 'q' + s * .2 + ' ' + s * .18 + ' ' + s * .4 + ' 0" fill="none" ' + S + '/>' +
      '<circle cx="' + (cx - s * .5) + '" cy="' + (cy + s * .22) + '" r="' + s * .09 + '" fill="' + P + '"/><circle cx="' + (cx + s * .5) + '" cy="' + (cy + s * .22) + '" r="' + s * .09 + '" fill="' + P + '"/>';
  }
  // 中央の絵(中心 100,150 あたり)
  var ART = {
    feather: function () { return '<path d="M70 210C70 150 110 100 150 80C150 130 120 190 70 210Z" fill="' + C + '" ' + S + '/><path d="M70 210L132 110" fill="none" ' + S + '/><path d="M92 176l22 4M102 158l24 2M112 140l20 0" ' + S + ' fill="none"/>' + st(60, 110, 12) + st(150, 200, 9); },
    infinity: function () { return '<path d="M100 150C80 120 40 120 40 150S80 180 100 150 160 120 160 150 120 180 100 150Z" fill="none" stroke="' + INK + '" stroke-width="12" stroke-linecap="round"/><path d="M100 150C80 120 40 120 40 150S80 180 100 150 160 120 160 150 120 180 100 150Z" fill="none" stroke="' + Y + '" stroke-width="6"/>' + st(100, 92, 14) + st(100, 210, 10, C); },
    pillars: function () { return '<rect x="44" y="90" width="26" height="130" rx="4" fill="' + INK + '"/><rect x="130" y="90" width="26" height="130" rx="4" fill="' + C + '" ' + S + '/><path d="M118 118a28 28 0 1 1 0 40a22 22 0 1 0 0-40Z" fill="' + Y + '" ' + S + '/>'; },
    venus: function () { return '<circle cx="100" cy="122" r="36" fill="' + P + '" ' + S + '/><path d="M100 158v54M78 190h44" fill="none" stroke="' + INK + '" stroke-width="8" stroke-linecap="round"/>' + ['M52 210q-8-30 6-56', 'M148 210q8-30-6-56'].map(function (d) { return '<path d="' + d + '" fill="none" ' + S + '/>'; }).join('') + '<ellipse cx="50" cy="172" rx="7" ry="12" fill="' + Y + '" ' + S + '/><ellipse cx="150" cy="172" rx="7" ry="12" fill="' + Y + '" ' + S + '/>'; },
    crown: function () { return '<path d="M48 190L56 118L80 150L100 106L120 150L144 118L152 190Z" fill="' + Y + '" ' + S + '/><rect x="46" y="188" width="108" height="20" rx="6" fill="' + O + '" ' + S + '/><circle cx="56" cy="114" r="7" fill="' + R + '" ' + S + '/><circle cx="100" cy="102" r="8" fill="' + B + '" ' + S + '/><circle cx="144" cy="114" r="7" fill="' + R + '" ' + S + '/>'; },
    keys: function () { return '<g transform="rotate(-30 100 150)"><circle cx="100" cy="92" r="20" fill="' + Y + '" ' + S + '/><circle cx="100" cy="92" r="7" fill="' + C + '" ' + S + '/><path d="M100 112v94M100 190h16M100 176h12" fill="none" stroke="' + INK + '" stroke-width="7" stroke-linecap="round"/></g><g transform="rotate(30 100 150)"><circle cx="100" cy="92" r="20" fill="' + C + '" ' + S + '/><circle cx="100" cy="92" r="7" fill="' + Y + '" ' + S + '/><path d="M100 112v94M100 190h-16M100 176h-12" fill="none" stroke="' + INK + '" stroke-width="7" stroke-linecap="round"/></g>'; },
    hearts: function () { var h = function (x, y, s, c) { return '<path d="M' + x + ' ' + (y + s * .9) + 'C' + (x - s * 1.4) + ' ' + y + ' ' + (x - s * .9) + ' ' + (y - s * .9) + ' ' + x + ' ' + (y - s * .35) + 'C' + (x + s * .9) + ' ' + (y - s * .9) + ' ' + (x + s * 1.4) + ' ' + y + ' ' + x + ' ' + (y + s * .9) + 'Z" fill="' + c + '" ' + S + '/>'; }; return h(78, 160, 38, P) + h(124, 142, 34, R) + st(150, 210, 10) + st(50, 98, 9); },
    arrow: function () { return '<path d="M40 176L130 176L130 196L168 150L130 104L130 124L40 124Z" fill="' + O + '" ' + S + '/><circle cx="66" cy="214" r="14" fill="' + C + '" ' + S + '/><circle cx="118" cy="214" r="14" fill="' + C + '" ' + S + '/>' + st(150, 94, 10); },
    lion: function () { var o = ''; for (var i = 0; i < 14; i++) { var a = i * Math.PI / 7; o += '<ellipse cx="' + (100 + 50 * Math.cos(a)).toFixed(1) + '" cy="' + (150 + 50 * Math.sin(a)).toFixed(1) + '" rx="18" ry="12" transform="rotate(' + (a * 180 / Math.PI).toFixed(0) + ' ' + (100 + 50 * Math.cos(a)).toFixed(1) + ' ' + (150 + 50 * Math.sin(a)).toFixed(1) + ')" fill="' + O + '" ' + S + '/>'; } return o + '<circle cx="100" cy="150" r="40" fill="' + Y + '" ' + S + '/>' + face(100, 146, 30) + '<path d="M94 162h12l-6 6Z" fill="' + INK + '"/>'; },
    lantern: function () { return '<path d="M100 76v20" ' + S + ' fill="none"/><path d="M76 96h48l-6 14H82Z" fill="' + O + '" ' + S + '/><rect x="74" y="110" width="52" height="74" rx="8" fill="' + Y + '" ' + S + '/><path d="M80 184h40l-6 14H86Z" fill="' + O + '" ' + S + '/>' + st(100, 147, 18, C) + '<path d="M50 120l-12-4M150 120l12-4M44 150H30M156 150h14M50 180l-12 4M150 180l12 4" ' + S + ' fill="none"/>'; },
    wheel: function () { var o = '<circle cx="100" cy="150" r="62" fill="' + O + '" ' + S + '/><circle cx="100" cy="150" r="46" fill="' + C + '" ' + S + '/>'; for (var i = 0; i < 8; i++) { var a = i * Math.PI / 4; o += '<path d="M100 150L' + (100 + 46 * Math.cos(a)).toFixed(1) + ' ' + (150 + 46 * Math.sin(a)).toFixed(1) + '" ' + S + '/>'; } return o + '<circle cx="100" cy="150" r="12" fill="' + Y + '" ' + S + '/>'; },
    scales: function () { return '<path d="M100 90v120M70 212h60" fill="none" stroke="' + INK + '" stroke-width="7" stroke-linecap="round"/><path d="M44 112h112" fill="none" ' + S + '/><circle cx="100" cy="88" r="9" fill="' + Y + '" ' + S + '/><path d="M44 112l-18 44h36ZM156 112l-18 44h36Z" fill="none" ' + S + '/><path d="M24 156a20 12 0 0 0 40 0ZM136 156a20 12 0 0 0 40 0Z" fill="' + Y + '" ' + S + '/>'; },
    drop: function () { return '<circle cx="100" cy="190" r="26" fill="' + Y + '" ' + S + '/>' + '<path d="M100 82C82 112 72 128 72 144a28 28 0 0 0 56 0c0-16-10-32-28-62Z" transform="rotate(180 100 132)" fill="' + B + '" ' + S + '/>' + st(52, 100, 10) + st(150, 112, 8); },
    butterfly: function () { return '<path d="M98 150C70 100 30 100 34 130S70 160 98 150Z" fill="' + P + '" ' + S + '/><path d="M102 150C130 100 170 100 166 130S130 160 102 150Z" fill="' + P + '" ' + S + '/><path d="M98 154C76 170 52 196 64 206S92 186 98 154Z" fill="' + Y + '" ' + S + '/><path d="M102 154C124 170 148 196 136 206S108 186 102 154Z" fill="' + Y + '" ' + S + '/><path d="M100 122v68" stroke="' + INK + '" stroke-width="7" stroke-linecap="round"/><path d="M100 124q-8-18-18-22M100 124q8-18 18-22" fill="none" ' + S + '/>'; },
    cups: function () { return '<path d="M40 110h44l-6 40H46Z" fill="' + Y + '" ' + S + '/><path d="M116 150h44l-6 40h-32Z" fill="' + O + '" ' + S + '/><path d="M80 122C110 128 118 140 128 156" fill="none" stroke="' + B + '" stroke-width="8" stroke-linecap="round"/><path d="M62 150v24M138 190v18" ' + S + ' fill="none"/>' + st(150, 96, 10) + st(56, 206, 9, C); },
    chain: function () { var o = ''; for (var i = 0; i < 4; i++) { o += '<ellipse cx="' + (58 + i * 28) + '" cy="' + (128 + i * 14) + '" rx="22" ry="13" transform="rotate(' + (i % 2 ? 60 : 20) + ' ' + (58 + i * 28) + ' ' + (128 + i * 14) + ')" fill="none" stroke="' + INK + '" stroke-width="9"/><ellipse cx="' + (58 + i * 28) + '" cy="' + (128 + i * 14) + '" rx="22" ry="13" transform="rotate(' + (i % 2 ? 60 : 20) + ' ' + (58 + i * 28) + ' ' + (128 + i * 14) + ')" fill="none" stroke="' + Y + '" stroke-width="4"/>'; } return o + st(60, 96, 10, C); },
    tower: function () { return '<path d="M70 216L78 110H122L130 216Z" fill="' + C + '" ' + S + '/><path d="M72 110L66 92H134L128 110Z" fill="' + O + '" ' + S + '/><rect x="92" y="130" width="16" height="22" rx="8" fill="' + INK + '"/><rect x="92" y="172" width="16" height="22" rx="8" fill="' + INK + '"/><path d="M150 70L122 108L138 110L112 146" fill="none" stroke="' + INK + '" stroke-width="10" stroke-linejoin="round"/><path d="M150 70L122 108L138 110L112 146" fill="none" stroke="' + Y + '" stroke-width="5" stroke-linejoin="round"/>'; },
    star: function () { return st(100, 140, 58) + st(48, 92, 12, C) + st(156, 90, 10, C) + st(52, 208, 9, C) + st(150, 204, 13, C); },
    moon: function () { return '<path d="M118 86A66 66 0 1 0 118 214A52 52 0 1 1 118 86Z" fill="' + Y + '" ' + S + '/><path d="M64 146q8 8 16 0" fill="none" ' + S + '/><circle cx="70" cy="164" r="5" fill="' + P + '"/>' + st(150, 120, 10, C) + st(160, 176, 7, C) + '<path d="M148 210q-4 10 0 12q4-2 0-12ZM132 222q-4 10 0 12q4-2 0-12Z" fill="' + B + '" ' + S.replace('4"', '2"') + '/>'; },
    sun: function () { var o = ''; for (var i = 0; i < 14; i++) { var a = i * Math.PI / 7, r1 = 50, r2 = i % 2 ? 76 : 66; o += '<path d="M' + (100 + r1 * Math.cos(a - .16)).toFixed(1) + ' ' + (150 + r1 * Math.sin(a - .16)).toFixed(1) + 'L' + (100 + r2 * Math.cos(a)).toFixed(1) + ' ' + (150 + r2 * Math.sin(a)).toFixed(1) + 'L' + (100 + r1 * Math.cos(a + .16)).toFixed(1) + ' ' + (150 + r1 * Math.sin(a + .16)).toFixed(1) + 'Z" fill="' + O + '" ' + S + '/>'; } return o + '<circle cx="100" cy="150" r="48" fill="' + Y + '" ' + S + '/>' + face(100, 146, 40); },
    wings: function () { var w = function (sx) { return '<path d="M100 160C' + (100 + sx * 30) + ' 110 ' + (100 + sx * 70) + ' 100 ' + (100 + sx * 76) + ' 120C' + (100 + sx * 60) + ' 126 ' + (100 + sx * 66) + ' 140 ' + (100 + sx * 54) + ' 146C' + (100 + sx * 44) + ' 152 ' + (100 + sx * 48) + ' 164 ' + (100 + sx * 36) + ' 168C' + (100 + sx * 24) + ' 172 ' + (100 + sx * 20) + ' 172 100 160Z" fill="' + C + '" ' + S + '/>'; }; return w(-1) + w(1) + '<circle cx="100" cy="152" r="12" fill="' + Y + '" ' + S + '/>' + st(100, 96, 14) + '<path d="M70 210h60" ' + S + ' fill="none"/>'; },
    wreath: function () { var o = '<ellipse cx="100" cy="150" rx="58" ry="74" fill="none" stroke="' + G + '" stroke-width="14"/><ellipse cx="100" cy="150" rx="58" ry="74" fill="none" ' + S + ' stroke-dasharray="6 12"/>'; o += '<circle cx="100" cy="150" r="28" fill="' + B + '" ' + S + '/><path d="M80 140q20 10 40 0M78 158q22 8 44 0" fill="none" stroke="' + C + '" stroke-width="4"/>'; return o + st(100, 72, 10) + st(100, 228, 10) + '<path d="M86 222q14 10 28 0" fill="none" stroke="' + R + '" stroke-width="6" stroke-linecap="round"/>'; }
  };
  function rays(bg) {
    var o = '';
    for (var i = 0; i < 16; i += 2) {
      var a1 = i * Math.PI / 8, a2 = (i + 1) * Math.PI / 8;
      o += '<path d="M100 150L' + (100 + 260 * Math.cos(a1)).toFixed(0) + ' ' + (150 + 260 * Math.sin(a1)).toFixed(0) + 'L' + (100 + 260 * Math.cos(a2)).toFixed(0) + ' ' + (150 + 260 * Math.sin(a2)).toFixed(0) + 'Z" fill="#fff" opacity=".28"/>';
    }
    return o;
  }
  window.TAROT_ART = ART;   // オラクルカードでも使う
  window.cardSVG = function (c, uid) {
    var id = 'cl' + (uid || c[0]);
    return '<svg viewBox="0 0 200 320" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="' + c[2] + 'のカード">' +
      '<defs><clipPath id="' + id + '"><rect x="4" y="4" width="192" height="312" rx="18"/></clipPath></defs>' +
      '<g clip-path="url(#' + id + ')"><rect width="200" height="320" fill="' + c[9] + '"/>' + rays() + '</g>' +
      '<rect x="4" y="4" width="192" height="312" rx="18" fill="none" stroke="' + INK + '" stroke-width="5"/>' +
      '<rect x="14" y="14" width="172" height="292" rx="12" fill="none" stroke="' + INK + '" stroke-width="1.5" stroke-dasharray="3 5"/>' +
      '<text x="100" y="52" text-anchor="middle" font-family="Shrikhand,Georgia,serif" font-size="30" fill="' + INK + '">' + c[1] + '</text>' +
      '<g>' + (ART[c[10]] || ART.star)() + '</g>' +
      '<rect x="26" y="252" width="148" height="40" rx="20" fill="#fff" stroke="' + INK + '" stroke-width="3"/>' +
      '<text x="100" y="279" text-anchor="middle" font-family="Zen Kaku Gothic New,Hiragino Sans,sans-serif" font-weight="900" font-size="' + (c[2].length > 5 ? 15 : 19) + '" fill="' + INK + '">' + c[2] + '</text></svg>';
  };
  window.backSVG = function () {
    var o = '';
    for (var y = 0; y < 7; y++) for (var x = 0; x < 5; x++) { if ((x + y) % 2) o += st(28 + x * 36, 34 + y * 42, 6, C); }
    return '<svg viewBox="0 0 200 320" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><rect x="4" y="4" width="192" height="312" rx="18" fill="#33305A" stroke="' + INK + '" stroke-width="5"/>' + o +
      '<circle cx="100" cy="160" r="54" fill="' + L + '" stroke="' + INK + '" stroke-width="4"/><path d="M114 120A44 44 0 1 0 114 200A34 34 0 1 1 114 120Z" fill="' + Y + '" stroke="' + INK + '" stroke-width="3"/>' +
      '<text x="100" y="292" text-anchor="middle" font-family="Shrikhand,Georgia,serif" font-size="24" fill="' + Y + '">Myon</text></svg>';
  };
})();
