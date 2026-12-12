(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.SRS = factory();
})(this, function () {
  // 忘却曲線に沿った復習間隔(日)。stage 0=未習得, 6以上=習得済み
  var INTERVALS = [0, 1, 2, 4, 8, 16, 32];
  var MASTER = 6;

  function pad(n) { return (n < 10 ? '0' : '') + n; }
  function dayKey(d) { d = d || new Date(); return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()); }
  function dayNum(key) { var p = key.split('-'); return Math.round(Date.UTC(+p[0], +p[1] - 1, +p[2]) / 86400000); }
  function addDays(key, n) { var d = new Date(dayNum(key) * 86400000 + n * 86400000); return d.getUTCFullYear() + '-' + pad(d.getUTCMonth() + 1) + '-' + pad(d.getUTCDate()); }

  // 回答結果から次の状態を返す
  function next(st, correct, today) {
    st = st || { stage: 0, due: today, seen: 0, ok: 0, ng: 0 };
    var s = { stage: st.stage, due: st.due, seen: st.seen + 1, ok: st.ok, ng: st.ng, fav: !!st.fav, last: today };
    if (correct) { s.ok++; s.stage = Math.min(MASTER, st.stage + 1); }
    else { s.ng++; s.stage = Math.max(1, st.stage - 2); }
    s.due = addDays(today, correct ? INTERVALS[s.stage] : 1);
    return s;
  }
  function isMastered(st) { return !!st && st.stage >= MASTER; }

  function dueList(words, prog, today) {
    var t = dayNum(today);
    return words.filter(function (w) {
      var p = prog[w.id]; return p && !isMastered(p) && dayNum(p.due) <= t;
    }).sort(function (a, b) { return dayNum(prog[a.id].due) - dayNum(prog[b.id].due); });
  }
  function newList(words, prog, n) {
    return words.filter(function (w) { return !prog[w.id]; }).slice(0, n);
  }
  function streak(log, today) {
    var d = today, n = 0;
    if (!log[d]) d = addDays(d, -1);
    while (log[d]) { n++; d = addDays(d, -1); }
    return n;
  }
  function shuffle(a, rnd) {
    rnd = rnd || Math.random; a = a.slice();
    for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(rnd() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; }
    return a;
  }
  function choices(words, target, rnd) {
    rnd = rnd || Math.random;
    var out = [], used = {}, tries = 0;
    used[target.ja] = 1;
    while (out.length < 3 && tries++ < 200) {
      var w = words[Math.floor(rnd() * words.length)];
      if (w.id === target.id || used[w.ja]) continue;
      used[w.ja] = 1; out.push(w);
    }
    return shuffle(out.concat([target]), rnd);
  }
  return { INTERVALS: INTERVALS, MASTER: MASTER, dayKey: dayKey, dayNum: dayNum, addDays: addDays, next: next,
    isMastered: isMastered, dueList: dueList, newList: newList, streak: streak, shuffle: shuffle, choices: choices };
});
