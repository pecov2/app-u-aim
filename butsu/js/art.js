/* 仏さまの絵(Myon の線)。butsuArt(id) → SVG(0 0 200 200) */
(function () {
  var K = '#2A2321', S = ' stroke="' + K + '" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"', s3 = ' stroke="' + K + '" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"';
  var Y = '#F5D66D', R = '#E5502E', B = '#3C64C8', G = '#78966B', P = '#E58DAA', W = '#fff', SKIN = '#F4E3C8', GOLD = '#EBC46A';
  // 持物の小さな絵(0 0 60 60)
  var AT = {
    none: function () { return '<circle cx="30" cy="30" r="10" fill="' + Y + '"' + s3 + '/>'; },
    pot: function () { return '<path d="M18 26h24l-2 18a10 10 0 0 1-20 0Z" fill="#9AC8EE"' + s3 + '/><path d="M22 26q8-10 16 0" fill="' + GOLD + '"' + s3 + '/>'; },
    crown: function () { return '<path d="M12 40l4-20 8 10 6-14 6 14 8-10 4 20Z" fill="' + GOLD + '"' + s3 + '/><circle cx="30" cy="34" r="3" fill="' + R + '"/>'; },
    lotus: function () { return '<path d="M30 46C20 40 16 30 22 20c6 6 8 16 8 26ZM30 46c10-6 14-16 8-26-6 6-8 16-8 26ZM30 46c-4-12-2-26 0-32 2 6 4 20 0 32Z" fill="#F5A3B8"' + s3 + '/>'; },
    flask: function () { return '<path d="M26 10h8v10c8 4 10 10 10 16a14 14 0 0 1-28 0c0-6 2-12 10-16Z" fill="#9AC8EE"' + s3 + '/><path d="M34 14l8-4" fill="none"' + s3 + '/>'; },
    hands: function () { var o = ''; for (var i = 0; i < 7; i++) { var a = (-150 + i * 20) * Math.PI / 180; o += '<path d="M30 40L' + (30 + 22 * Math.cos(a)).toFixed(1) + ' ' + (40 + 22 * Math.sin(a)).toFixed(1) + '" stroke="' + K + '" stroke-width="3" stroke-linecap="round"/><circle cx="' + (30 + 22 * Math.cos(a)).toFixed(1) + '" cy="' + (40 + 22 * Math.sin(a)).toFixed(1) + '" r="4" fill="' + SKIN + '" stroke="' + K + '" stroke-width="2"/>'; } return o; },
    jewel: function () { return '<path d="M30 12c10 10 14 16 14 22a14 14 0 0 1-28 0c0-6 4-12 14-22Z" fill="#9AC8EE"' + s3 + '/><path d="M26 34q2-8 6-10" stroke="#fff" stroke-width="3" stroke-linecap="round"/><path d="M20 46h20" stroke="' + R + '" stroke-width="4" stroke-linecap="round"/>'; },
    staff: function () { return '<path d="M30 54V22" stroke="' + K + '" stroke-width="4" stroke-linecap="round"/><path d="M30 22c-10 0-10-14 0-14s10 14 0 14Z" fill="none"' + s3 + '/><circle cx="20" cy="18" r="3" fill="' + GOLD + '" stroke="' + K + '" stroke-width="2"/><circle cx="40" cy="18" r="3" fill="' + GOLD + '" stroke="' + K + '" stroke-width="2"/>'; },
    pagoda: function () { return '<path d="M30 8v8M18 20h24l-4 6H22ZM20 32h20l-3 6H23ZM22 44h16v8H22Z" fill="' + GOLD + '"' + s3 + '/>'; },
    sword: function () { return '<path d="M30 6l5 8v28h-10V14Z" fill="#EEF0F4"' + s3 + '/><path d="M18 42h24" stroke="' + K + '" stroke-width="5" stroke-linecap="round"/><path d="M30 44v10" stroke="' + R + '" stroke-width="6" stroke-linecap="round"/>'; },
    elephant: function () { return '<path d="M10 34c0-12 10-18 22-18s20 8 20 18v14h-8v-8h-6v8h-8v-8h-6v8h-8v-8c-6 2-8-2-6-8Z" fill="#fff"' + s3 + '/><path d="M14 34c-4 4-4 12 2 14" fill="none"' + s3 + '/><circle cx="20" cy="28" r="2" fill="' + K + '"/>'; },
    bow: function () { return '<path d="M16 8c20 10 20 34 0 44" fill="none" stroke="#8A5A3C" stroke-width="4" stroke-linecap="round"/><path d="M16 8v44" stroke="' + K + '" stroke-width="1.6"/><path d="M12 30h36l-6-5M48 30l-6 5" fill="none"' + s3 + '/><path d="M10 30l6-4v8Z" fill="' + R + '"/>'; },
    snake: function () { return '<path d="M12 44c8-10 18 2 24-6s-8-14 0-20 14 2 12 8" fill="none" stroke="' + K + '" stroke-width="8" stroke-linecap="round"/><path d="M12 44c8-10 18 2 24-6s-8-14 0-20 14 2 12 8" fill="none" stroke="' + G + '" stroke-width="4" stroke-linecap="round"/>'; },
    ox: function () { return '<path d="M12 30c0-10 8-14 18-14s18 4 18 14-8 18-18 18-18-8-18-18Z" fill="#6E6A8E"' + s3 + '/><path d="M14 20C6 16 6 8 10 6M46 20c8-4 8-12 4-14" fill="none"' + s3 + '/><circle cx="24" cy="30" r="2.5" fill="#fff"/><circle cx="36" cy="30" r="2.5" fill="#fff"/>'; },
    vajra: function () { return '<rect x="25" y="24" width="10" height="12" rx="3" fill="' + GOLD + '"' + s3 + '/><path d="M30 24V8M22 22c0-8 4-12 8-14M38 22c0-8-4-12-8-14M30 36v16M22 38c0 8 4 12 8 14M38 38c0 8-4 12-8 14" fill="none"' + s3 + '/>'; },
    peacock: function () { var o = ''; for (var i = 0; i < 5; i++) { var a = (-160 + i * 35) * Math.PI / 180; o += '<ellipse cx="' + (30 + 18 * Math.cos(a)).toFixed(1) + '" cy="' + (40 + 18 * Math.sin(a)).toFixed(1) + '" rx="6" ry="8" fill="#3FB5B0" stroke="' + K + '" stroke-width="2"/><circle cx="' + (30 + 18 * Math.cos(a)).toFixed(1) + '" cy="' + (40 + 18 * Math.sin(a)).toFixed(1) + '" r="2.5" fill="' + B + '"/>'; } return o + '<circle cx="30" cy="42" r="7" fill="' + B + '"' + s3 + '/>'; },
    biwa: function () { return '<path d="M30 52c-12 0-16-10-12-20s8-14 12-14 8 4 12 14-0 20-12 20Z" fill="#C08A5A"' + s3 + '/><path d="M30 18V6M26 8h8" fill="none"' + s3 + '/><path d="M26 22v24M30 20v28M34 22v24" stroke="' + K + '" stroke-width="1.4"/>'; },
    mallet: function () { return '<rect x="12" y="14" width="30" height="18" rx="6" fill="' + GOLD + '"' + s3 + '/><path d="M28 32l10 20" stroke="#8A5A3C" stroke-width="5" stroke-linecap="round"/><path d="M18 20h4M30 20h6" stroke="' + R + '" stroke-width="3" stroke-linecap="round"/>'; },
    radish: function () { return '<path d="M24 22h12l-4 30a2 2 0 0 1-4 0Z" fill="#fff"' + s3 + '/><path d="M30 22c-6-10-12-12-16-10M30 22c0-10 2-14 6-16M30 22c6-8 12-8 16-6" fill="none" stroke="' + G + '" stroke-width="4" stroke-linecap="round"/>'; },
    fan: function () { return '<path d="M30 50L10 22a28 28 0 0 1 40 0Z" fill="' + R + '"' + s3 + '/><circle cx="30" cy="30" r="5" fill="' + Y + '"/>'; },
    sunmoon: function () { return '<circle cx="20" cy="26" r="11" fill="' + R + '"' + s3 + '/><path d="M42 16a11 11 0 1 0 6 20 9 9 0 1 1-6-20Z" fill="' + Y + '"' + s3 + '/>'; }
  };
  function figure(kind, id, col) {
    var o = '';
    // 光背
    if (kind === 'myoo') { var f = ''; for (var i = 0; i < 9; i++) { var a = (-200 + i * 27.5) * Math.PI / 180, x = 100 + 70 * Math.cos(a), y = 96 + 70 * Math.sin(a); f += (i ? 'Q' : 'M') + (i ? (100 + 88 * Math.cos(a - .24)).toFixed(0) + ' ' + (96 + 88 * Math.sin(a - .24)).toFixed(0) + ' ' : '') + x.toFixed(0) + ' ' + y.toFixed(0); } o += '<path d="' + f + 'L100 150Z" fill="#F4A988"' + S + '/>'; }
    else o += '<circle cx="100" cy="86" r="60" fill="' + col + '"' + S + '/>';
    // 体(衣)
    var robe = kind === 'ten' ? '#9AC8EE' : kind === 'myoo' ? '#5B5690' : kind === 'nyorai' ? '#E9A46A' : '#F5C2D6';
    if (id === 'jizo') robe = '#C9C2BA';
    if (id === 'aizen') robe = R;
    o += '<path d="M48 186c0-44 22-70 52-70s52 26 52 70Z" fill="' + robe + '"' + S + '/>';
    if (kind === 'ten') o += '<path d="M70 140h60l-6 30H76Z" fill="' + GOLD + '"' + s3 + '/><circle cx="100" cy="152" r="7" fill="' + R + '"' + s3 + '/>';
    if (kind === 'nyorai' || id === 'jizo') o += '<path d="M64 186c10-30 24-44 36-44" fill="none"' + s3 + '/>';
    // 頭
    var skin = kind === 'myoo' && id !== 'kujaku' ? (id === 'aizen' ? '#E87950' : '#6F8FD0') : id === 'dainichi' ? GOLD : SKIN;
    if (kind === 'nyorai' && id !== 'dainichi') { o += '<circle cx="100" cy="64" r="14" fill="#5B4636"' + s3 + '/>'; }
    o += '<circle cx="100" cy="90" r="30" fill="' + skin + '"' + S + '/>';
    if (kind === 'nyorai' && id !== 'dainichi') { o += '<path d="M70 84c0-24 60-24 60 0" fill="#5B4636"' + s3 + '/>'; for (var j = 0; j < 7; j++) o += '<circle cx="' + (76 + j * 8) + '" cy="' + (72 - Math.sin(j / 6 * Math.PI) * 8).toFixed(0) + '" r="2.4" fill="#2A2321"/>'; }
    if (kind === 'bosatsu' && id !== 'jizo') o += '<path d="M72 72l6-18 10 10 12-16 12 16 10-10 6 18Z" fill="' + GOLD + '"' + s3 + '/><circle cx="100" cy="64" r="4" fill="' + R + '"/>';
    if (id === 'dainichi') o += '<path d="M68 70l6-22 12 12 14-18 14 18 12-12 6 22Z" fill="' + GOLD + '"' + s3 + '/>';
    if (kind === 'ten') o += id === 'benzaiten' || id === 'kisshoten' ? '<path d="M72 74c4-20 52-20 56 0" fill="#2A2321"' + s3 + '/><circle cx="100" cy="56" r="10" fill="#2A2321"/><circle cx="100" cy="56" r="4" fill="' + R + '"/>' : '<path d="M70 80c0-28 60-28 60 0l-6-2c-4-14-44-14-48 0Z" fill="' + GOLD + '"' + s3 + '/><path d="M100 52v-10" stroke="' + K + '" stroke-width="4" stroke-linecap="round"/>';
    if (kind === 'myoo' && id !== 'kujaku') o += '<path d="M76 60c4-12 44-12 48 0" fill="#E5502E"' + s3 + '/>';
    if (id === 'kujaku') o += '<path d="M72 72l6-18 10 10 12-16 12 16 10-10 6 18Z" fill="' + GOLD + '"' + s3 + '/>';
    // 顔
    if (kind === 'myoo' && id !== 'kujaku') o += '<path d="M82 84l12 4M118 84l-12 4" stroke="' + K + '" stroke-width="4" stroke-linecap="round"/><circle cx="90" cy="92" r="3.5" fill="#fff" stroke="' + K + '" stroke-width="2"/><circle cx="110" cy="92" r="3.5" fill="#fff" stroke="' + K + '" stroke-width="2"/><path d="M90 108q10-6 20 0" fill="none"' + s3 + '/><path d="M93 106l2 5 2-5M103 106l2 5 2-5" fill="#fff" stroke="' + K + '" stroke-width="1.6"/>';
    else o += '<path d="M86 92q5 3 10 0M104 92q5 3 10 0" fill="none"' + s3 + '/><path d="M94 106q6 4 12 0" fill="none"' + s3 + '/><circle cx="100" cy="80" r="2.4" fill="' + (kind === 'nyorai' || kind === 'bosatsu' ? K : 'none') + '"/>';
    return o;
  }
  window.butsuAttr = function (k) { return '<svg viewBox="0 0 60 60" aria-hidden="true">' + (AT[k] || AT.none)() + '</svg>'; };
  window.butsuArt = function (id) {
    var b = window.BUTSU[id], kind = b[2], col = window.KIND[kind][3];
    return '<svg viewBox="0 0 200 200" aria-hidden="true">' + figure(kind, id, col) + '<g transform="translate(138 132)"><circle cx="30" cy="30" r="30" fill="#fff" stroke="' + K + '" stroke-width="3.5"/>' + (AT[b[11]] || AT.none)().replace(/^/, '') + '</g></svg>';
  };
})();
