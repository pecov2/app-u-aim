/* Myon 地図アプリ共通 ― window.MAP = {center:[lat,lng], zoom, types:[[key,label,color]], places:[[name,lat,lng,type,region,sub,text,facts[[k,v]]]]} */
(function () {
  var M = window.MAP, $ = function (s) { return document.querySelector(s); }, esc = function (t) { return String(t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var TY = {}; M.types.forEach(function (t) { TY[t[0]] = t; });
  var map = L.map('map', { scrollWheelZoom: false, tap: true }).setView(M.center, M.zoom);
  L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', { maxZoom: 18, attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors' }).addTo(map);
  map.on('focus', function () { map.scrollWheelZoom.enable(); }); map.on('blur', function () { map.scrollWheelZoom.disable(); });
  var on = {}; M.types.forEach(function (t) { on[t[0]] = true; });
  var marks = M.places.map(function (p, i) {
    var t = TY[p[3]], ic = L.divIcon({ className: 'mpin', html: '<span style="background:' + t[2] + '"></span>', iconSize: [22, 22], iconAnchor: [11, 11], popupAnchor: [0, -10] });
    var m = L.marker([p[1], p[2]], { icon: ic, title: p[0], alt: p[0] });
    m.bindPopup(function () { return pop(p); }, { maxWidth: 300 }); m._i = i; return m;
  });
  function pop(p) { var t = TY[p[3]]; return '<div class="mpop"><span class="mtag" style="background:' + t[2] + '">' + esc(t[1]) + '</span><b>' + esc(p[0]) + '</b><small>' + esc(p[4]) + '</small><p class="msub">' + esc(p[5]) + '</p><p>' + esc(p[6]) + '</p>' + (p[7] || []).map(function (f) { return '<p class="mf"><i>' + esc(f[0]) + '</i>' + esc(f[1]) + '</p>'; }).join('') + (p[8] ? '<a class="mgo mapp" href="' + esc(p[8][1]) + '">' + esc(p[8][0]) + ' →</a><br>' : '') + '<a class="mgo" target="_blank" rel="noopener" href="https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(p[0] + ' ' + p[4]) + '">Googleマップで見る →</a></div>'; }
  var group = L.layerGroup().addTo(map), here = null, order = M.places.map(function (p, i) { return i; });
  $('#mchips').innerHTML = M.types.map(function (t) { return '<button type="button" class="mchip on" data-t="' + t[0] + '" aria-pressed="true"><i style="background:' + t[2] + '"></i>' + esc(t[1]) + '</button>'; }).join('');
  function draw() {
    group.clearLayers(); var q = ($('#mq').value || '').trim(), n = 0, html = '';
    order.forEach(function (i) { var p = M.places[i]; if (!on[p[3]]) return; if (q && (p[0] + p[4] + p[5] + p[6]).indexOf(q) < 0) return; group.addLayer(marks[i]); n++;
      html += '<li><button type="button" data-i="' + i + '"><i style="background:' + TY[p[3]][2] + '"></i><b>' + esc(p[0]) + '</b><small>' + esc(p[4]) + (here ? '・約' + Math.round(dist(here, p)) + 'km' : '') + '</small></button></li>'; });
    $('#mlist').innerHTML = html || '<li class="none">見つかりませんでした</li>'; $('#mcount').textContent = n + 'か所';
  }
  function dist(a, p) { var R = 6371, r = Math.PI / 180, dl = (p[1] - a[0]) * r, dg = (p[2] - a[1]) * r, x = Math.sin(dl / 2) * Math.sin(dl / 2) + Math.cos(a[0] * r) * Math.cos(p[1] * r) * Math.sin(dg / 2) * Math.sin(dg / 2); return 2 * R * Math.asin(Math.sqrt(x)); }
  $('#mchips').addEventListener('click', function (e) { var b = e.target.closest('.mchip'); if (!b) return; on[b.dataset.t] = !on[b.dataset.t]; b.classList.toggle('on', on[b.dataset.t]); b.setAttribute('aria-pressed', on[b.dataset.t]); draw(); });
  $('#mq').addEventListener('input', draw);
  $('#mlist').addEventListener('click', function (e) { var b = e.target.closest('[data-i]'); if (!b) return; var i = +b.dataset.i, p = M.places[i]; map.flyTo([p[1], p[2]], Math.max(map.getZoom(), 11), { duration: .8 }); setTimeout(function () { marks[i].openPopup(); }, 850); document.getElementById('map').scrollIntoView({ behavior: 'smooth', block: 'center' }); });
  $('#mnear').addEventListener('click', function () {
    var b = this; if (!navigator.geolocation) { b.textContent = 'この端末では使えません'; return; } b.textContent = '現在地を調べています…';
    navigator.geolocation.getCurrentPosition(function (pos) { here = [pos.coords.latitude, pos.coords.longitude]; order.sort(function (a, c) { return dist(here, M.places[a]) - dist(here, M.places[c]); }); b.textContent = '現在地から近い順に並びました'; L.circleMarker(here, { radius: 8, color: '#2A2321', fillColor: '#3C64C8', fillOpacity: 1 }).addTo(map).bindTooltip('現在地'); draw(); },
      function () { b.textContent = '現在地を取得できませんでした'; }, { timeout: 10000 });
  });
  $('#mrand').addEventListener('click', function () { var vis = order.filter(function (i) { return on[M.places[i][3]]; }); var i = vis[Math.floor(Math.random() * vis.length)], p = M.places[i]; map.flyTo([p[1], p[2]], 10, { duration: 1 }); setTimeout(function () { marks[i].openPopup(); }, 1050); });
  try { map.fitBounds(M.places.map(function (p) { return [p[1], p[2]]; }), { padding: [24, 24], maxZoom: 7 }); } catch (e) {}
  draw();
})();
