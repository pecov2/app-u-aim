(function () {
  var $ = function (s) { return document.querySelector(s); };
  $('#bgo').addEventListener('click', function () {
    var a = $('#b1').value.trim().replace(/</g, '&lt;'), b = $('#b2').value.trim().replace(/</g, '&lt;');
    $('#bres').innerHTML = a ? '<p class="br1">これまでの信念:<s>' + a + '</s></p>' + (b ? '<p class="br2">いまから選ぶ信念:<b>' + b + '</b></p><p class="note">セスは、「力の場は現在にある」と語りました。新しい信念を、今日のどんな小さな行動で表せるか、考えてみましょう。</p>' : '<p class="note">2のらんに、新しく選びたい信念を書いてみましょう。</p>') : '<p class="note">1のらんに、気になっている思いこみを書いてみましょう。</p>';
  });
})();
