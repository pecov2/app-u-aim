(function () {
  var cb = document.getElementById('st'); 
  cb.addEventListener('change', function () { document.getElementById('stz').style.display = cb.checked ? '' : 'none'; });
})();
