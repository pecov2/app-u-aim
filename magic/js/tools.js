document.addEventListener('DOMContentLoaded', function () {
  document.getElementById('tools').innerHTML = window.TOOLS.map(function (t) { return '<div class="tl" style="--c:' + t[3] + '" data-z="tools">' + window.MZ.icon(t[4], t[3], 70) + '<b>' + t[0] + ' ― ' + t[1] + '</b><span>' + t[5] + '</span><small>タロット:' + t[2] + 'のスート</small></div>'; }).join('');
});
