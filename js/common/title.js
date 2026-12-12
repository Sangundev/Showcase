(function () {
  var h1 = document.getElementById('pagetitle');
  var nav = document.getElementById('subnav');
  if (!h1 || !nav) return;

  var BASE_VI = 'Dự án'; // chữ gốc tiếng Việt, dịch qua t()

  function sync() {
    var cur = nav.querySelector('a[aria-current="page"]');
    var b = cur && cur.querySelector('b');
    var label = b ? b.textContent.trim() : '';
    var isAll = !cur || cur === nav.querySelector('a:first-child');
    var keep = !(isAll || !label); // Mini app / Website / Other...: giữ nguyên, không để Google dịch
    h1.classList.toggle('notranslate', keep);
    h1.setAttribute('translate', keep ? 'no' : 'yes');
    h1.textContent = keep ? label : BASE_VI;
  }

  // subnav.js render lại hoặc đổi aria-current thì tự cập nhật
  new MutationObserver(sync).observe(nav, {
    subtree: true,
    childList: true,
    attributes: true,
    attributeFilter: ['aria-current']
  });

  // dự phòng khi click + khi đổi ngôn ngữ
  nav.addEventListener('click', function () { setTimeout(sync, 0); });
  document.addEventListener('langchange', function () { setTimeout(sync, 0); });

  sync();
})();