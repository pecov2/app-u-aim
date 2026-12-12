/*
 * AdSense 設定(詰将棋と同じ。ここだけ編集すれば広告の出し方を変えられます)
 * - 本番(app.u-aim.com)でだけ広告を読み込みます。PCで index.html を開いたときは出ません。
 * - SLOT に広告ユニットの番号を入れると、「UFO・未確認飛行現象図鑑について」の手前に広告枠が出ます。空なら枠は出ません。
 */
(function () {
  'use strict';
  var CLIENT = 'ca-pub-8050823753741478';
  var SLOT = '';   // 例: '1234567890'
  var HOSTS = ['app.u-aim.com'];

  if (HOSTS.indexOf(location.hostname) < 0) return;

  var s = document.createElement('script');
  s.async = true;
  s.crossOrigin = 'anonymous';
  s.src = 'https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=' + CLIENT;
  document.head.appendChild(s);

  var box = document.getElementById('adSlot');
  if (!box || !SLOT) return;
  box.hidden = false;
  box.innerHTML = '<div class="ad-label">広告</div>' +
    '<ins class="adsbygoogle" style="display:block" data-ad-client="' + CLIENT + '" data-ad-slot="' + SLOT +
    '" data-ad-format="auto" data-full-width-responsive="true"></ins>';
  try { (window.adsbygoogle = window.adsbygoogle || []).push({}); } catch (e) { /* 広告が出なくてもアプリは動く */ }
})();
