/* Myon 図鑑の共通部品:カード図鑑・くわしい説明・年表・用語集・イラスト */
(function () {
  'use strict';
  var K = '#2A2321', W = '#fff';
  function S(d, f, w) { return '<path d="' + d + '" fill="' + (f || 'none') + '" stroke="' + K + '" stroke-width="' + (w || 3) + '" stroke-linejoin="round" stroke-linecap="round"/>'; }
  function C(x, y, r, f, w) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + (f || 'none') + '" stroke="' + K + '" stroke-width="' + (w || 3) + '"/>'; }
  var Y = '#F5D66D', R = '#E5502E', B = '#7FA9D9', G = '#7FA05B', P = '#9B6FC4', PK = '#F5C2D6', N = '#33305A', BR = '#8A5A3C', GR = '#B8B8B8', O = '#F2A33A';
  var I = {
    bolt: function () { return S('M46 8L22 44h16l-6 28 26-40H42Z', Y); },
    trident: function () { return S('M40 72V22M28 12v14c0 6 6 8 12 8s12-2 12-8V12M40 10v16', 'none', 4) + S('M24 16l4-6 4 6M36 14l4-6 4 6M48 16l4-6 4 6', 'none', 3); },
    owl: function () { return S('M20 64V34c0-14 8-22 20-22s20 8 20 22v30Z', '#C8A27A') + C(31, 34, 8, W) + C(49, 34, 8, W) + C(31, 34, 3, K, 1) + C(49, 34, 3, K, 1) + S('M37 44l3 6 3-6Z', O) + S('M20 16l8 8M60 16l-8 8'); },
    sun: function () { var o = ''; for (var i = 0; i < 8; i++) { var a = i * Math.PI / 4; o += S('M' + (40 + 22 * Math.cos(a)).toFixed(1) + ' ' + (40 + 22 * Math.sin(a)).toFixed(1) + 'L' + (40 + 32 * Math.cos(a)).toFixed(1) + ' ' + (40 + 32 * Math.sin(a)).toFixed(1)); } return o + C(40, 40, 15, Y); },
    moon: function () { return S('M50 10a30 30 0 1 0 18 46A24 24 0 1 1 50 10Z', '#F4EBD5'); },
    bow: function () { return S('M24 10c30 8 30 52 0 60M24 10v60', 'none', 3) + S('M14 40h48M54 34l8 6-8 6', 'none', 3); },
    heart: function () { return S('M40 66S12 48 12 30c0-10 8-16 16-16 6 0 10 4 12 8 2-4 6-8 12-8 8 0 16 6 16 16 0 18-28 36-28 36Z', PK); },
    spear: function () { return S('M18 66L56 24', 'none', 4) + S('M52 14l14 0 0 14-8 2-8-8Z', GR); },
    hammer: function () { return S('M16 18h40v18H16Z', GR) + S('M36 36v32', BR, 7); },
    wing: function () { return S('M12 50c10-30 40-38 58-34-6 6-12 8-20 8 6 2 10 4 14 8-8 4-16 4-22 2 4 4 6 8 6 14-14 4-28 6-36 2Z', W); },
    flame: function () { return S('M40 70c-16 0-24-12-24-24 0-14 12-22 14-36 8 8 10 16 10 22 4-4 6-10 6-14 10 8 18 20 18 30 0 12-8 22-24 22Z', O) + S('M40 62c-6 0-10-4-10-10 0-6 6-10 8-16 6 6 12 10 12 16 0 6-4 10-10 10Z', Y, 2); },
    wave: function () { return S('M8 40c8-10 16-10 24 0s16 10 24 0 12-10 16-4M8 56c8-10 16-10 24 0s16 10 24 0 12-10 16-4', 'none', 4).replace(/stroke="#2A2321"/g, 'stroke="' + B + '"') + S('M8 24c8-10 16-10 24 0s16 10 24 0 12-10 16-4', 'none', 3); },
    wheat: function () { var o = S('M40 72V14', 'none', 3); for (var i = 0; i < 4; i++) { var y = 20 + i * 12; o += S('M40 ' + y + 'c-8-2-12-8-12-12 8 0 12 6 12 12ZM40 ' + y + 'c8-2 12-8 12-12-8 0-12 6-12 12Z', Y, 2); } return o; },
    grape: function () { var o = S('M40 12v8M40 16c8-6 16-4 20 0', 'none', 3); [[32, 30], [48, 30], [40, 38], [28, 42], [52, 42], [34, 50], [46, 50], [40, 60]].forEach(function (p) { o += C(p[0], p[1], 7, P, 2.5); }); return o; },
    helmet: function () { return S('M18 58V36c0-14 10-24 22-24s22 10 22 24v22H48V40H32v18Z', GR) + S('M40 12c-4-6 0-10 8-8-4 2-4 6-8 8Z', R, 2); },
    lyre: function () { return S('M24 66c-8-18-6-38 6-50M56 66c8-18 6-38-6-50M22 66h36M28 24h24', 'none', 4) + S('M34 24v42M40 24v42M46 24v42', 'none', 1.5); },
    shield: function () { return S('M40 10l26 8v20c0 16-12 28-26 32-14-4-26-16-26-32V18Z', B) + S('M40 20v40M24 36h32', 'none', 3); },
    tree: function () { return S('M36 72V46h8v26Z', BR) + C(40, 30, 22, G) + C(26, 40, 12, G) + C(54, 40, 12, G); },
    eye: function () { return S('M8 40c10-14 20-20 32-20s22 6 32 20c-10 14-20 20-32 20S18 54 8 40Z', W) + C(40, 40, 10, B) + C(40, 40, 4, K, 1) + S('M30 60l-6 12M40 62v12', 'none', 3); },
    ankh: function () { return S('M40 34c-10 0-14-8-14-14s6-12 14-12 14 6 14 12-4 14-14 14ZM40 34v38M24 42h32', 'none', 5).replace('fill="none"', 'fill="none"'); },
    feather: function () { return S('M58 10C30 16 18 40 20 68c24-6 38-30 38-58Z', W) + S('M58 10L20 68M32 52l10-2M38 40l12-2M44 28l10-2', 'none', 2); },
    scale: function () { return S('M40 12v56M24 68h32M14 24h52', 'none', 3) + S('M14 24l-8 18h16ZM66 24l-8 18h16Z', Y, 2.5); },
    skull: function () { return S('M18 38c0-16 10-26 22-26s22 10 22 26c0 8-4 12-8 14v10H26V52c-4-2-8-6-8-14Z', '#F4F1EA') + C(31, 38, 6, K, 1) + C(49, 38, 6, K, 1) + S('M34 62v-6M40 62v-6M46 62v-6', 'none', 2); },
    snake: function () { return S('M18 66c0-12 12-14 22-14s20-4 20-14-10-14-20-14-14-4-14-10 6-8 14-8', 'none', 9).replace('stroke="#2A2321"', 'stroke="' + G + '"') + C(48, 8, 3, K, 1); },
    dragon: function () { return S('M10 50c8-10 14-4 20-12s4-18 14-22 18 2 22 10l8-2-4 8c4 6 2 12-4 14-8 2-10-6-16-4-8 2-6 14-16 18s-16-2-24-10Z', G) + C(56, 24, 2.5, K, 1) + S('M60 14l6-8M52 14l-2-8', 'none', 2.5); },
    phoenix: function () { return S('M40 64c-10-6-14-16-10-26 2-6 8-10 10-18 4 6 4 12 2 16 6-4 14-4 18 2-8 0-12 6-12 12 8-2 14 2 16 8-10-2-16 2-24 6Z', R) + S('M40 64c-4 4-10 8-18 8M40 64c0 4-2 8-6 10M44 62c4 4 8 6 14 6', 'none', 2.5).replace(/stroke="#2A2321"/g, 'stroke="' + O + '"') + S('M38 22l-6-8M42 20l2-10', 'none', 2.5); },
    crown: function () { return S('M12 58V24l14 14 14-22 14 22 14-14v34Z', Y) + C(40, 46, 4, R, 2); },
    lotus: function () { return S('M40 62C28 52 26 34 40 16c14 18 12 36 0 46Z', PK) + S('M40 62c-14 0-26-10-28-26 14 0 24 10 28 26Zm0 0c14 0 26-10 28-26-14 0-24 10-28 26Z', PK); },
    wheel: function () { var o = C(40, 40, 28, Y) + C(40, 40, 6, R, 2); for (var i = 0; i < 8; i++) { var a = i * Math.PI / 4; o += S('M' + (40 + 6 * Math.cos(a)).toFixed(1) + ' ' + (40 + 6 * Math.sin(a)).toFixed(1) + 'L' + (40 + 28 * Math.cos(a)).toFixed(1) + ' ' + (40 + 28 * Math.sin(a)).toFixed(1), 'none', 2.5); } return o; },
    conch: function () { return S('M20 50c0-20 14-36 34-36 6 8 4 18-2 24 8 4 10 14 4 20-12 8-30 8-36-8Z', '#F4EBD5') + S('M30 46c6-10 14-14 22-14M34 54c8-6 16-8 22-6', 'none', 2); },
    star: function () { return S('M40 8l9 21 23 2-17 15 5 23-20-12-20 12 5-23-17-15 23-2Z', Y); },
    book: function () { return S('M10 60c10-6 20-6 30 0 10-6 20-6 30 0V18c-10-6-20-6-30 0-10-6-20-6-30 0Z', '#FBF1CC') + S('M40 18v42', 'none', 2.5); },
    sword: function () { return S('M40 8l6 8v36h-12V16Z', '#DCE3EA') + S('M26 52h28M40 52v18', 'none', 4) + C(40, 70, 3, Y, 2); },
    cup: function () { return S('M20 18h40c0 18-8 28-20 28S20 36 20 18Z', Y) + S('M40 46v16M28 66h24', 'none', 4); },
    key: function () { return C(26, 30, 12, Y) + S('M36 36l30 30M54 54l6-6M60 60l6-6', 'none', 4); },
    horse: function () { return S('M18 66l4-22c-6-4-6-12 0-16l10-8 4-10 4 8c10 2 18 10 18 22v26h-8V50H30l-4 16Z', W) + C(36, 26, 2, K, 1); },
    unicorn: function () { return I.horse() + S('M38 14l8-12', 'none', 3).replace('stroke="#2A2321"', 'stroke="' + O + '"'); },
    wolf: function () { return S('M14 60l8-30 8-16 6 12h8l6-12 8 16 8 30c-8 6-18 10-26 10s-18-4-26-10Z', GR) + C(32, 40, 2.5, K, 1) + C(48, 40, 2.5, K, 1) + S('M36 54l4 4 4-4', 'none', 2.5); },
    raven: function () { return S('M14 48c4-14 16-22 30-20l10-6 8 4-8 4c4 8 2 18-6 24l-6 10-4-8c-10 2-20-2-24-8Z', N) + C(56, 28, 2, W, 1); },
    cat: function () { return S('M20 66c-4-10-2-22 6-30l-2-20 12 12h8l12-12-2 20c8 8 10 20 6 30Z', '#2A2321') + C(33, 42, 3, Y, 1) + C(47, 42, 3, Y, 1); },
    bull: function () { return S('M16 18c4 10 12 14 18 14h12c6 0 14-4 18-14M28 32c-4 10-2 26 12 34 14-8 16-24 12-34Z', '#F4EBD5') + C(34, 44, 2.5, K, 1) + C(46, 44, 2.5, K, 1); },
    scarab: function () { return S('M40 22c12 0 18 10 18 24s-8 24-18 24-18-10-18-24 6-24 18-24Z', B) + S('M40 22v48M22 40H10M58 40h12M24 54l-12 8M56 54l12 8M24 30L14 20M56 30l10-10', 'none', 3) + S('M30 14c4 4 16 4 20 0', 'none', 3); },
    mask: function () { return S('M14 22c16-8 36-8 52 0 0 24-10 42-26 46-16-4-26-22-26-46Z', '#3FB5B0') + S('M24 34l10 4M56 34l-10 4M32 54h16', 'none', 3) + C(29, 38, 3, K, 1) + C(51, 38, 3, K, 1); },
    mountain: function () { return S('M6 66L30 24l10 14 10-18 24 46Z', '#B9D19E') + S('M42 30l8-10 6 10-6-2Z', W, 2); },
    cloud: function () { return S('M18 54c-8 0-12-6-10-12s8-8 12-6c0-10 8-16 16-14 4-8 16-8 20 0 8-2 16 4 14 14 8 0 10 10 4 14-2 4-6 4-10 4Z', W); },
    peach: function () { return S('M40 68c-16 0-24-12-24-24 0-14 12-22 24-18 12-4 24 4 24 18 0 12-8 24-24 24Z', PK) + S('M40 26c0 14-4 26-8 34M40 24c4-8 12-10 18-8-2 6-10 10-18 8Z', G, 2); },
    tortoise: function () { return S('M14 48c0-16 12-26 26-26s26 10 26 26Z', G) + S('M66 44c6 0 8 4 6 8h-8M20 48l-4 10M60 48l4 10M30 48l-2 10M50 48l2 10', 'none', 3) + S('M26 34l14 8 14-8M40 26v16', 'none', 2); },
    tiger: function () { return S('M16 62c-4-18 2-34 10-42l2-10 8 8h8l8-8 2 10c8 8 14 24 10 42Z', O) + S('M26 34l8 4M54 34l-8 4M30 26l4 6M50 26l-4 6M36 56h8', 'none', 2.5) + C(33, 44, 2.5, K, 1) + C(47, 44, 2.5, K, 1); },
    crane: function () { return S('M50 12c6 0 8 6 4 10L44 34c10 4 18 14 16 26-14 2-26-4-32-16L14 52l4-8 10-8c2-10 10-18 18-20Z', W) + C(52, 14, 3, R, 1); },
    harp: function () { return S('M20 68V14c20 0 40 16 44 40L20 68Z', '#E8B84A') + S('M28 18v46M36 20v40M44 26v30M52 34v18', 'none', 1.5); },
    cauldron: function () { return S('M14 30h52c0 22-10 34-26 34S14 52 14 30Z', '#5A5A5A') + S('M10 30h60M22 64l-4 8M58 64l4 8', 'none', 3) + S('M30 22c-4-6 4-8 0-14M44 22c-4-6 4-8 0-14', 'none', 2.5); },
    antler: function () { return C(40, 50, 14, '#C8A27A') + S('M30 40C22 30 22 16 30 8M22 26l-8-6M24 16l-8-2M50 40c8-10 8-24 0-32M58 26l8-6M56 16l8-2', 'none', 3.5); },
    triskele: function () { return S('M40 40c0-10 10-14 16-8s2 18-10 18M40 40c-10 6-20 0-18-8s14-10 22 0M40 40c8 6 4 18-4 20s-16-8-10-18', 'none', 4); },
    clover: function () { return C(40, 26, 12, G) + C(26, 44, 12, G) + C(54, 44, 12, G) + S('M40 48v22', 'none', 4); },
    boat: function () { return S('M8 46h64c-4 12-16 18-32 18S12 58 8 46Z', Y) + S('M40 46V12l18 30H40', W); },
    apple: function () { return S('M40 26c-14-8-28 2-26 18 2 16 14 26 26 22 12 4 24-6 26-22 2-16-12-26-26-18Z', '#E8B84A') + S('M40 26c0-8 4-14 10-16M42 16c6-4 14-2 16 4-6 2-12 2-16-4Z', G, 2.5); },
    ring: function () { return C(40, 46, 20, 'none', 7).replace('stroke="#2A2321"', 'stroke="#E8B84A"') + C(40, 46, 20, 'none', 2) + S('M34 22l6-10 6 10-6 6Z', B, 2.5); },
    goat: function () { return S('M24 30c-8-4-12-14-8-22 6 4 10 10 14 16M56 30c8-4 12-14 8-22-6 4-10 10-14 16M26 30h28c4 10 2 24-14 36-16-12-18-26-14-36Z', W) + S('M36 66l4 8 4-8', 'none', 2.5) + C(34, 42, 2.5, K, 1) + C(46, 42, 2.5, K, 1); },
    pyramid: function () { return S('M6 66L40 14l34 52Z', '#E8C88A') + S('M40 14l6 52', 'none', 2) + C(62, 18, 7, Y, 2.5); },
    jar: function () { return S('M28 12h24v6c10 4 14 16 12 30-2 12-10 20-24 20S18 60 16 48c-2-14 2-26 12-30Z', '#C88A5A') + S('M20 40h40', 'none', 2); },
    hand: function () { return S('M26 70V38l-8-10c-2-4 4-8 8-4l4 6V12c0-4 6-4 6 0v20-24c0-4 6-4 6 0v24-20c0-4 6-4 6 0v22-14c0-4 6-4 6 0v26c0 14-6 24-18 24Z', '#FBE3D0'); },
    om: function () { return '<text x="40" y="58" text-anchor="middle" font-size="50" font-family="serif" fill="' + R + '">ॐ</text>'; },
    scroll: function () { return S('M16 18h44v44H20a4 4 0 0 1 0-8h4V18', '#FBF1CC') + S('M30 30h20M30 38h20M30 46h14', 'none', 2.5); },
    flask: function () { return S('M34 10h12M36 10v20L18 62a5 5 0 0 0 4 8h36a5 5 0 0 0 4-8L44 30V10', W) + S('M24 52h32l6 12H18Z', '#3FB5B0', 2); },
    tablet: function () { return S('M18 10h44v60H18Z', '#C8A27A') + S('M26 22l6 4-6 4M38 22l6 4-6 4M50 22l6 4-6 4M26 40l6 4-6 4M38 40l6 4-6 4M26 56l6 4-6 4M44 56l6 4-6 4', 'none', 2); },
    planet: function () { return C(40, 40, 18, O) + S('M8 48c10-8 54-24 64-16 4 4-14 14-30 20s-30 4-34-4Z', 'none', 3); },
    bird: function () { return S('M10 46c12-4 18-14 30-14 6 0 10 4 12 8l12-4-6 8c2 12-8 22-22 22-10 0-18-4-26-20Z', B) + C(50, 40, 2.5, K, 1); },
    fox: function () { return S('M16 18l12 14h24l12-14-2 22c0 14-10 26-22 30-12-4-22-16-22-30Z', O) + S('M34 58l6 6 6-6', W, 2) + C(32, 44, 2.5, K, 1) + C(48, 44, 2.5, K, 1); },
    spiral: function () { var d = 'M40 40', a; for (var t = 0; t < 18; t += .3) { a = t; d += 'L' + (40 + 1.8 * t * Math.cos(a)).toFixed(1) + ' ' + (40 + 1.8 * t * Math.sin(a)).toFixed(1); } return S(d, 'none', 3.5); },
    kirin: function () { return I.horse().replace('fill="#fff"', 'fill="#F5D66D"') + S('M36 14l4-10 4 10', 'none', 3); },
    pegasus: function () { return I.horse() + S('M44 40c8-14 20-18 30-16-4 6-10 8-16 8 4 2 6 4 8 8-8 2-14 2-20 0Z', W, 2.5); },
    griffin: function () { return S('M14 66l6-20c-4-8 0-18 8-22l8-10 12 4-4 6 6 6-6 2c8 4 14 14 14 26v8h-8l-2-10H28l-4 10Z', O) + S('M40 30c10-16 24-20 34-16-6 6-12 8-20 8', W, 2.5) + C(38, 20, 2, K, 1); },
    cerberus: function () { var o = ''; [18, 40, 62].forEach(function (x, i) { o += S('M' + (x - 12) + ' ' + (40 - (i === 1 ? 8 : 0)) + 'l4-14 8 6 8-6 4 14c0 10-6 16-12 16s-12-6-12-16Z', '#5A5A5A', 2.5) + C(x - 4, 38 - (i === 1 ? 8 : 0), 2, R, 1) + C(x + 4, 38 - (i === 1 ? 8 : 0), 2, R, 1); }); return o; },
    kraken: function () { var o = S('M24 40c0-18 8-30 16-30s16 12 16 30Z', P); [22, 32, 42, 52, 58].forEach(function (x, i) { o += S('M' + (x - 2) + ' 40c' + (i % 2 ? '-6' : '6') + ' 10 ' + (i % 2 ? '6' : '-6') + ' 18 0 30', 'none', 4).replace('stroke="#2A2321"', 'stroke="' + P + '"'); }); return o + C(34, 30, 3, Y, 1) + C(46, 30, 3, Y, 1); },
    mermaid: function () { return C(40, 18, 8, '#FBE3D0') + S('M32 28h16l-2 16c8 10 10 18 4 24l10 6H40l-2-6c-8-6-10-14-6-22Z', '#3FB5B0'); },
    oni: function () { return C(40, 42, 24, R) + S('M28 22l-4-14 10 10M52 22l4-14-10 10', Y, 2.5) + S('M30 54h20l-4 6H34Z', W, 2) + C(32, 38, 3, Y, 1.5) + C(48, 38, 3, Y, 1.5); },
    tengu: function () { return C(40, 40, 22, R) + S('M40 40l26 4-26 6Z', R) + S('M28 30l10 4M52 30l-10 4', 'none', 3); },
    kappa: function () { return C(40, 44, 22, G) + S('M24 30c6-8 26-8 32 0Z', '#DDEBF5') + S('M32 54c4 4 12 4 16 0', Y, 2.5) + C(33, 42, 3, K, 1) + C(47, 42, 3, K, 1); },
    lion: function () { var o = ''; for (var i = 0; i < 12; i++) { var a = i * Math.PI / 6; o += C((40 + 22 * Math.cos(a)).toFixed(1), (40 + 22 * Math.sin(a)).toFixed(1), 9, O, 2); } return o + C(40, 40, 18, Y) + C(34, 38, 2.5, K, 1) + C(46, 38, 2.5, K, 1) + S('M36 48l4 4 4-4', 'none', 2.5); },
    wind: function () { return S('M8 30h40a8 8 0 1 0-8-8M8 42h52a8 8 0 1 1-8 8M8 54h26', 'none', 4); },
    flower: function () { var o = S('M40 74V46', 'none', 3) + S('M40 62c-8 0-12-6-12-10 8 0 12 4 12 10Z', G, 2); for (var i = 0; i < 5; i++) { var a = i * 72 * Math.PI / 180, x = 40 + 12 * Math.sin(a), y = 30 - 12 * Math.cos(a); o += C(x.toFixed(1), y.toFixed(1), 9, PK, 2.5); } return o + C(40, 30, 7, Y, 2.5); },
    drum: function () { return S('M40 12a28 28 0 1 1 0 56a28 28 0 1 1 0-56Z', '#E8C88A', 3) + C(40, 40, 20, 'none', 1.5) + S('M30 32l20 16M50 32L30 48', 'none', 2) + S('M64 18l10-8', 'none', 4); },
    bear: function () { return C(22, 22, 9, BR, 2.5) + C(58, 22, 9, BR, 2.5) + S('M40 70c-16 0-26-12-26-26s10-24 26-24 26 10 26 24-10 26-26 26Z', BR, 3) + S('M40 48c-6 0-10 4-10 8s4 8 10 8 10-4 10-8-4-8-10-8Z', '#F4EAD5', 2) + C(32, 38, 2.5, K, 0) + C(48, 38, 2.5, K, 0) + C(40, 52, 2.5, K, 0); },
    rabbit: function () { return S('M30 40c-4-14-2-26 4-26s8 12 6 26M46 40c0-14 4-26 10-24s4 14-2 26', '#fff', 2.5) + S('M40 70c-14 0-22-8-22-18s8-16 22-16 22 6 22 16-8 18-22 18Z', '#fff', 3) + C(33, 50, 2.5, K, 0) + C(47, 50, 2.5, K, 0) + S('M38 58h4', 'none', 2); },
    mouse: function () { return C(22, 30, 9, '#DCE3EA', 2.5) + C(58, 30, 9, '#DCE3EA', 2.5) + S('M40 66c-14 0-22-10-22-22s10-18 22-18 22 6 22 18-8 22-22 22Z', '#DCE3EA', 3) + C(33, 44, 2.5, K, 0) + C(47, 44, 2.5, K, 0) + C(40, 54, 3, PK, 1.5); },
    egg: function () { return S('M40 14c14 0 24 22 24 38s-10 22-24 22-24-8-24-22 10-38 24-38Z', Y, 3) + S('M24 46l8-6 8 6 8-6 8 6', 'none', 2.5); },
    herb: function () { return S('M40 70V30', 'none', 4) + S('M40 42c-12-2-18-12-16-22 10 2 16 10 16 22Zm0 10c12-2 18-12 16-22-10 2-16 10-16 22Z', G, 2.5) + C(40, 22, 7, PK, 2.5); },
    torii: function () { return S('M10 22q30-8 60 0l-2 6q-28-6-56 0Z', R) + S('M18 34h44v6H18Z', R) + S('M24 26v46h6V26M50 26v46h6V26', R); }
  };
  function icon(k, bg, size) {
    var body = '';
    if (k && k.indexOf('t:') === 0) body = '<text x="40" y="54" text-anchor="middle" font-size="38" font-weight="900" fill="' + K + '" font-family="serif">' + k.slice(2) + '</text>';
    else body = (I[k] || I.star)();
    return '<svg viewBox="0 0 80 80" width="' + (size || 64) + '" height="' + (size || 64) + '" aria-hidden="true">' + (bg ? '<circle cx="40" cy="40" r="39" fill="' + bg + '"/>' : '') + body + '</svg>';
  }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  window.MZ = { icon: icon, esc: esc, icons: I };

  document.addEventListener('DOMContentLoaded', function () {
    var Z = window.ZK || {}, $ = function (s) { return document.querySelector(s); };
    // ヒーロー
    var h = $('#zhero');
    if (h) {
      var ks = (h.dataset.icons || 'star').split(','), bg = h.dataset.bg || '#33305A', mid = ks[0], ring = ks.slice(1), o = '<svg viewBox="0 0 360 360" role="img" aria-label="' + esc(h.dataset.label || '') + '"><circle cx="180" cy="180" r="160" fill="' + bg + '"/>';
      o += '<g class="zspin" style="transform-origin:180px 180px">';
      ring.forEach(function (k, i) { var a = -Math.PI / 2 + i * 2 * Math.PI / ring.length, x = 180 + 112 * Math.cos(a) - 34, y = 180 + 112 * Math.sin(a) - 34; o += '<g transform="translate(' + x.toFixed(1) + ' ' + y.toFixed(1) + ')"><circle cx="34" cy="34" r="34" fill="#fff" opacity=".92"/><g transform="translate(4 4) scale(.75)">' + (I[k] || I.star)() + '</g></g>'; });
      o += '</g><circle cx="180" cy="180" r="62" fill="#fff" stroke="' + K + '" stroke-width="3"/><g transform="translate(130 130) scale(1.25)">' + (mid.indexOf('t:') === 0 ? '<text x="40" y="54" text-anchor="middle" font-size="38" font-weight="900" font-family="serif">' + mid.slice(2) + '</text>' : (I[mid] || I.star)()) + '</g></svg>';
      h.innerHTML = o;
    }
    // カード図鑑
    var cards = Z.cards || [], BY = {}, filt = 'all', q = '';
    cards.forEach(function (c) { BY[c[0]] = c; });
    function match(c) { if (filt !== 'all' && c[3] !== filt) return false; if (q && (c[1] + c[2] + c[6] + c[7]).indexOf(q) < 0) return false; return true; }
    function grid() {
      var g = $('#zgrid'); if (!g) return;
      var L = cards.filter(match);
      if ($('#zcount')) $('#zcount').textContent = L.length + '件';
      g.innerHTML = L.map(function (c) { return '<button class="zc" data-z="' + c[0] + '" style="--c:' + c[4] + '"><span class="zi">' + icon(c[5], c[4], 64) + '</span><span class="zt"><b>' + c[1] + '</b><small>' + c[2] + '</small><em>' + c[6] + '</em></span></button>'; }).join('') || '<p>見つかりませんでした。</p>';
    }
    var f = $('#zfilt');
    if (f && Z.cats) {
      f.innerHTML = '<button class="chip on" type="button" data-f="all">すべて</button>' + Z.cats.map(function (c) { return '<button class="chip" type="button" data-f="' + c[0] + '">' + c[1] + '</button>'; }).join('');
      f.addEventListener('click', function (e) { var b = e.target.closest('.chip'); if (!b) return; filt = b.dataset.f; f.querySelectorAll('.chip').forEach(function (x) { x.classList.toggle('on', x === b); x.setAttribute('aria-pressed', x === b); }); grid(); });
    }
    if ($('#zq')) $('#zq').addEventListener('input', function () { q = this.value.trim(); grid(); });
    grid();
    window.MZ.open = function (id) {
      var c = BY[id], d = $('#dlg'); if (!c || !d) return;
      var cat = (Z.cats || []).filter(function (x) { return x[0] === c[3]; })[0];
      $('#dlgBody').innerHTML = '<div class="zh" style="--c:' + c[4] + '"><span class="zi">' + icon(c[5], c[4], 92) + '</span><div><p class="en">' + c[2] + '</p><h2>' + c[1] + '</h2><p class="zs">' + (cat ? '<span>' + cat[1] + '</span>' : '') + c[6] + '</p></div></div><p>' + c[7] + '</p>' +
        (c[8] && c[8].length ? '<div class="zf">' + c[8].map(function (x) { return '<div><b>' + x[0] + '</b>' + x[1] + '</div>'; }).join('') + '</div>' : '') +
        (c[9] && c[9].length ? '<p class="zr">関連:' + c[9].filter(function (r) { return BY[r]; }).map(function (r) { return '<button class="lk" data-z="' + r + '">' + BY[r][1] + '</button>'; }).join('') + '</p>' : '');
      if (!d.open) d.showModal(); d.scrollTop = 0;
    };
    document.addEventListener('click', function (e) { var b = e.target.closest('[data-z]'); if (b) { e.preventDefault(); window.MZ.open(b.dataset.z); } });
    document.addEventListener('keydown', function (e) { var b = e.target.closest && e.target.closest('g[data-z]'); if (b && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); window.MZ.open(b.dataset.z); } });
    if ($('#dlgX')) { $('#dlgX').addEventListener('click', function () { $('#dlg').close(); }); $('#dlg').addEventListener('click', function (e) { if (e.target === this) this.close(); }); }
    // 年表
    if ($('#ztl') && Z.timeline) $('#ztl').innerHTML = Z.timeline.map(function (t) { return '<li><b>' + t[0] + '</b>' + t[1] + '</li>'; }).join('');
    // 用語集
    if ($('#zgl') && Z.gloss) {
      var gl = function (s) { $('#zgl').innerHTML = Z.gloss.filter(function (g) { return !s || (g[0] + g[1]).indexOf(s) >= 0; }).map(function (g) { return '<div class="zg"><b>' + g[0] + '</b><p>' + g[1] + '</p></div>'; }).join('') || '<p>見つかりませんでした。</p>'; };
      gl(''); if ($('#zglq')) $('#zglq').addEventListener('input', function () { gl(this.value.trim()); });
    }
    // 物語
    if ($('#zst') && Z.stories) {
      $('#zst').innerHTML = Z.stories.map(function (s, i) { return '<details class="zsd"' + (i ? '' : ' open') + '><summary><span class="n">' + (i + 1) + '</span>' + s[0] + '</summary><div>' + s[1].map(function (p) { return '<p>' + p + '</p>'; }).join('') + '</div></details>'; }).join('');
    }
  });
})();
