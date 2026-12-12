/* お気に入り:この端末(app.u-aim.com)の中だけに保存 */
(function () {
  var K = 'myon-fav-v1', app = location.pathname.split('/').filter(Boolean)[0], top = document.querySelector('header.top');
  if (!app || !top) return;
  var nm = (document.querySelector('header.top .name') || {}).textContent || document.title.split('｜')[0];
  function get() { try { return JSON.parse(localStorage.getItem(K) || '[]'); } catch (e) { return []; } }
  function put(a) { try { localStorage.setItem(K, JSON.stringify(a)); } catch (e) {} }
  var b = document.createElement('button'); b.type = 'button'; b.className = 'favbtn';
  function paint() { var on = get().some(function (f) { return f.k === app; }); b.classList.toggle('on', on); b.setAttribute('aria-pressed', on); b.innerHTML = '<span aria-hidden="true">' + (on ? '★' : '☆') + '</span>' + (on ? 'お気に入り済み' : 'お気に入り'); }
  b.addEventListener('click', function () { var a = get(), i = -1; a.forEach(function (f, j) { if (f.k === app) i = j; }); if (i >= 0) a.splice(i, 1); else a.unshift({ k: app, n: nm, t: Date.now() }); put(a.slice(0, 60)); paint(); });
  paint(); top.appendChild(b);
})();
