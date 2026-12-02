// Share panel. Runs entirely in the visitor's browser; nothing is sent anywhere.
(function () {
  var URL_TO_SHARE = 'https://thetakeeconomy.com/prospectus/';
  var TITLE = 'The Alethecratic Initiative: Capital Prospectus';
  var TEXT = 'Civic infrastructure that runs on people, not lobbyists or party bosses.';

  var dialog = document.getElementById('share-dialog');
  if (!dialog) return;
  var status = dialog.querySelector('[data-share-status]');
  var nativeBtn = dialog.querySelector('[data-share-native]');

  if (navigator.share) nativeBtn.hidden = false;

  document.querySelectorAll('[data-share-open]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      status.textContent = '';
      if (typeof dialog.showModal === 'function') dialog.showModal();
      else dialog.setAttribute('open', '');
    });
  });
  dialog.querySelectorAll('[data-share-close]').forEach(function (btn) {
    btn.addEventListener('click', function () { dialog.close ? dialog.close() : dialog.removeAttribute('open'); });
  });
  dialog.addEventListener('click', function (e) { if (e.target === dialog) dialog.close(); });

  nativeBtn.addEventListener('click', function () {
    navigator.share({ title: TITLE, text: TEXT, url: URL_TO_SHARE }).catch(function () {});
  });

  dialog.querySelector('[data-share-copy]').addEventListener('click', function () {
    var done = function () { status.textContent = 'Link copied.'; };
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(URL_TO_SHARE).then(done, function () { fallbackCopy(); done(); });
    } else { fallbackCopy(); done(); }
  });
  function fallbackCopy() {
    var input = dialog.querySelector('[data-share-url]');
    input.select();
    try { document.execCommand('copy'); } catch (e) {}
  }
})();
