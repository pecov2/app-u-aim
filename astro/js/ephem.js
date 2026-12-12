/* 天体の位置の計算(Paul Schlyter「How to compute planetary positions」の方法)。
   黄経(度)を返す。精度はおおむね1〜2分角(月は数分角)で、占星術の目安としては十分です。 */
(function (root) {
  'use strict';
  var R = Math.PI / 180;
  function rev(x) { return ((x % 360) + 360) % 360; }
  function sind(x) { return Math.sin(x * R); } function cosd(x) { return Math.cos(x * R); }
  function atan2d(y, x) { return Math.atan2(y, x) / R; }
  // 2000年1月0日0時UTからの日数
  function dayNum(date) { return date.getTime() / 864e5 + 2440587.5 - 2451543.5; }
  function kepler(M, e) { var E = M + e / R * sind(M) * (1 + e * cosd(M)); for (var i = 0; i < 8; i++) E = E - (E - e / R * sind(E) - M) / (1 - e * cosd(E)); return E; }
  var EL = {   // N, i, w, a, e, M (各 [定数, d係数])
    sun: [[0, 0], [0, 0], [282.9404, 4.70935e-5], [1, 0], [0.016709, -1.151e-9], [356.0470, 0.9856002585]],
    moon: [[125.1228, -0.0529538083], [5.1454, 0], [318.0634, 0.1643573223], [60.2666, 0], [0.054900, 0], [115.3654, 13.0649929509]],
    mercury: [[48.3313, 3.24587e-5], [7.0047, 5.0e-8], [29.1241, 1.01444e-5], [0.387098, 0], [0.205635, 5.59e-10], [168.6562, 4.0923344368]],
    venus: [[76.6799, 2.46590e-5], [3.3946, 2.75e-8], [54.8910, 1.38374e-5], [0.723330, 0], [0.006773, -1.302e-9], [48.0052, 1.6021302244]],
    mars: [[49.5574, 2.11081e-5], [1.8497, -1.78e-8], [286.5016, 2.92961e-5], [1.523688, 0], [0.093405, 2.516e-9], [18.6021, 0.5240207766]],
    jupiter: [[100.4542, 2.76854e-5], [1.3030, -1.557e-7], [273.8777, 1.64505e-5], [5.20256, 0], [0.048498, 4.469e-9], [19.8950, 0.0830853001]],
    saturn: [[113.6634, 2.38980e-5], [2.4886, -1.081e-7], [339.3939, 2.97661e-5], [9.55475, 0], [0.055546, -9.499e-9], [316.9670, 0.0334442282]],
    uranus: [[74.0005, 1.3978e-5], [0.7733, 1.9e-8], [96.6612, 3.0565e-5], [19.18171, -1.55e-8], [0.047318, 7.45e-9], [142.5905, 0.011725806]],
    neptune: [[131.7806, 3.0173e-5], [1.7700, -2.55e-7], [272.8461, -6.027e-6], [30.05826, 3.313e-8], [0.008606, 2.15e-9], [260.2471, 0.005995147]]
  };
  function el(k, d) { return EL[k].map(function (p) { return p[0] + p[1] * d; }); }
  // 軌道要素から、日心(月は地心)の黄道直交座標
  function orbit(k, d) {
    var o = el(k, d), N = o[0], i = o[1], w = o[2], a = o[3], e = o[4], M = rev(o[5]);
    var E = kepler(M, e), xv = a * (cosd(E) - e), yv = a * Math.sqrt(1 - e * e) * sind(E);
    var v = atan2d(yv, xv), r = Math.sqrt(xv * xv + yv * yv);
    var x = r * (cosd(N) * cosd(v + w) - sind(N) * sind(v + w) * cosd(i));
    var y = r * (sind(N) * cosd(v + w) + cosd(N) * sind(v + w) * cosd(i));
    var z = r * sind(v + w) * sind(i);
    return { x: x, y: y, z: z, M: M, w: w, N: N };
  }
  function sunXY(d) { var s = orbit('sun', d); return s; }
  function sunLon(d) { var s = sunXY(d); return rev(atan2d(s.y, s.x)); }
  function moonLon(d) {
    var m = orbit('moon', d), s = el('sun', d), Ms = rev(s[5]), ws = s[2], Ls = rev(Ms + ws);
    var Mm = m.M, Lm = rev(Mm + m.w + m.N), D = rev(Lm - Ls), F = rev(Lm - m.N);
    var lon = atan2d(m.y, m.x);
    lon += -1.274 * sind(Mm - 2 * D) + 0.658 * sind(2 * D) - 0.186 * sind(Ms) - 0.059 * sind(2 * Mm - 2 * D) - 0.057 * sind(Mm - 2 * D + Ms)
      + 0.053 * sind(Mm + 2 * D) + 0.046 * sind(2 * D - Ms) + 0.041 * sind(Mm - Ms) - 0.035 * sind(D) - 0.031 * sind(Mm + Ms)
      - 0.015 * sind(2 * F - 2 * D) + 0.011 * sind(Mm - 4 * D);
    return rev(lon);
  }
  function helio(k, d) {
    var p = orbit(k, d);
    if (k === 'jupiter' || k === 'saturn' || k === 'uranus') {
      var Mj = rev(19.8950 + 0.0830853001 * d), Ms = rev(316.9670 + 0.0334442282 * d), Mu = rev(142.5905 + 0.011725806 * d);
      var lon = atan2d(p.y, p.x), lat = atan2d(p.z, Math.sqrt(p.x * p.x + p.y * p.y)), r = Math.sqrt(p.x * p.x + p.y * p.y + p.z * p.z);
      if (k === 'jupiter') lon += -0.332 * sind(2 * Mj - 5 * Ms - 67.6) - 0.056 * sind(2 * Mj - 2 * Ms + 21) + 0.042 * sind(3 * Mj - 5 * Ms + 21) - 0.036 * sind(Mj - 2 * Ms) + 0.022 * cosd(Mj - Ms) + 0.023 * sind(2 * Mj - 3 * Ms + 52) - 0.016 * sind(Mj - 5 * Ms - 69);
      if (k === 'saturn') {
        lon += 0.812 * sind(2 * Mj - 5 * Ms - 67.6) - 0.229 * cosd(2 * Mj - 4 * Ms - 2) + 0.119 * sind(Mj - 2 * Ms - 3) + 0.046 * sind(2 * Mj - 6 * Ms - 69) + 0.014 * sind(Mj - 3 * Ms + 32);
        lat += -0.020 * cosd(2 * Mj - 4 * Ms - 2) + 0.018 * sind(2 * Mj - 6 * Ms - 49);
      }
      if (k === 'uranus') lon += 0.040 * sind(Ms - 2 * Mu + 6) + 0.035 * sind(Ms - 3 * Mu + 33) - 0.015 * sind(Mj - Mu + 20);
      p = { x: r * cosd(lat) * cosd(lon), y: r * cosd(lat) * sind(lon), z: r * sind(lat) };
    }
    return p;
  }
  function pluto(d) {   // 冥王星(近似式。1800〜2100年ごろに有効)
    var S = 50.03 + 0.033459652 * d, P = 238.95 + 0.003968789 * d;
    var lon = 238.9508 + 0.00400703 * d - 19.799 * sind(P) + 19.848 * cosd(P) + 0.897 * sind(2 * P) - 4.956 * cosd(2 * P) + 0.610 * sind(3 * P) + 1.211 * cosd(3 * P) - 0.341 * sind(4 * P) - 0.190 * cosd(4 * P) + 0.128 * sind(5 * P) - 0.034 * cosd(5 * P) - 0.038 * sind(6 * P) + 0.031 * cosd(6 * P) + 0.020 * sind(S - P) - 0.010 * cosd(S - P);
    var lat = -3.9082 - 5.453 * sind(P) - 14.975 * cosd(P) + 3.527 * sind(2 * P) + 1.673 * cosd(2 * P) - 1.051 * sind(3 * P) + 0.328 * cosd(3 * P) + 0.179 * sind(4 * P) - 0.292 * cosd(4 * P) + 0.019 * sind(5 * P) + 0.100 * cosd(5 * P) - 0.031 * sind(6 * P) - 0.026 * cosd(6 * P) + 0.011 * cosd(S - P);
    var r = 40.72 + 6.68 * sind(P) + 6.90 * cosd(P) - 1.18 * sind(2 * P) - 0.03 * cosd(2 * P) + 0.15 * sind(3 * P) - 0.14 * cosd(3 * P);
    return { x: r * cosd(lat) * cosd(lon), y: r * cosd(lat) * sind(lon), z: r * sind(lat) };
  }
  function geoLon(k, d) {
    if (k === 'sun') return sunLon(d);
    if (k === 'moon') return moonLon(d);
    var p = k === 'pluto' ? pluto(d) : helio(k, d), s = sunXY(d);
    var lon = atan2d(p.y + s.y, p.x + s.x);
    return rev(lon);
  }
  // 平均の月の交点(ドラゴンヘッド)
  function node(d) { return rev(125.1228 - 0.0529538083 * d); }
  // 黄道傾斜角
  function ecl(d) { return 23.4393 - 3.563e-7 * d; }
  // 地方恒星時(度)
  function lst(date, lonE) { var d = dayNum(date), s = el('sun', d), L = rev(s[5] + s[2]); var ut = (date.getUTCHours() + date.getUTCMinutes() / 60 + date.getUTCSeconds() / 3600); return rev(L + 180 + ut * 15 + lonE); }
  // ASC と MC
  function angles(date, lat, lonE) {
    var d = dayNum(date), e = ecl(d), ramc = lst(date, lonE);
    var mc = rev(atan2d(sind(ramc), cosd(ramc) * cosd(e)));
    var asc = rev(atan2d(cosd(ramc), -(sind(ramc) * cosd(e) + Math.tan(lat * R) * sind(e))));
    return { asc: asc, mc: mc, ramc: ramc, e: e };
  }
  // プラシーダス法のハウス(高緯度で求まらないときはイコールハウス)
  function houses(date, lat, lonE) {
    var a = angles(date, lat, lonE), e = a.e, ramc = a.ramc;
    function lonFromRa(ra) { return rev(atan2d(sind(ra), cosd(ra) * cosd(e))); }
    function sda(lon) { var dec = Math.asin(sind(e) * sind(lon)) / R, t = Math.tan(lat * R) * Math.tan(dec * R); return Math.abs(t) >= 1 ? null : 90 + Math.asin(t) / R; }
    // 上半分: RA = RAMC + f×半昼弧 / 下半分: RA = RAMC + 180 − f×半夜弧
    function cusp(f, below) {
      var ra = rev(ramc + (below ? 180 - f * 90 : f * 90));
      for (var n = 0; n < 60; n++) {
        var s = sda(lonFromRa(ra)); if (s == null) return null;
        var nra = below ? rev(ramc + 180 - f * (180 - s)) : rev(ramc + f * s);
        var dd = Math.abs(((nra - ra + 540) % 360) - 180); ra = nra; if (dd < 1e-8) break;
      }
      return lonFromRa(ra);
    }
    var c11 = cusp(1 / 3), c12 = cusp(2 / 3), c2 = cusp(2 / 3, true), c3 = cusp(1 / 3, true), c = [];
    if (Math.abs(lat) > 66 || c11 == null || c12 == null || c2 == null || c3 == null) {
      for (var j = 0; j < 12; j++) c.push(rev(a.asc + 30 * j));
      return { cusp: c, asc: a.asc, mc: a.mc, sys: 'equal' };
    }
    c = [a.asc, c2, c3, rev(a.mc + 180), rev(c11 + 180), rev(c12 + 180), rev(a.asc + 180), rev(c2 + 180), rev(c3 + 180), a.mc, c11, c12];
    return { cusp: c, asc: a.asc, mc: a.mc, sys: 'placidus' };
  }
  var KEYS = ['sun', 'moon', 'mercury', 'venus', 'mars', 'jupiter', 'saturn', 'uranus', 'neptune', 'pluto'];
  function chart(date, lat, lonE) {
    var d = dayNum(date), pl = {};
    KEYS.forEach(function (k) {
      var l = geoLon(k, d), l2 = geoLon(k, d + 0.5);
      pl[k] = { lon: l, retro: k !== 'sun' && k !== 'moon' && ((l2 - l + 540) % 360 - 180) < 0 };
    });
    pl.node = { lon: node(d), retro: true };
    var out = { planets: pl };
    if (lat != null) out.houses = houses(date, lat, lonE);
    return out;
  }
  root.ASTRO = { chart: chart, geoLon: geoLon, dayNum: dayNum, angles: angles, houses: houses, KEYS: KEYS, rev: rev };
})(typeof window !== 'undefined' ? window : globalThis);
