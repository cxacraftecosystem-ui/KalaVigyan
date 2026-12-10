BP.figure('fig-record', function (fig, kit) {
  'use strict';
  var bar = fig.querySelector('.rc-keys');
  if (!bar) return;
  var buttons = Array.prototype.slice.call(bar.querySelectorAll('button'));
  var words = { all: 'Showing records and claims.', r: 'Showing the dated records; claims are faded.', c: 'Showing the claims; dated records are faded.' };
  function show(v, say) {
    fig.classList.toggle('only-r', v === 'r');
    fig.classList.toggle('only-c', v === 'c');
    buttons.forEach(function (b) { var on = b.getAttribute('data-v') === v; b.setAttribute('aria-pressed', on ? 'true' : 'false'); b.tabIndex = on ? 0 : -1; });
    if (say) kit.say(words[v]);
  }
  buttons.forEach(function (b, i) {
    b.addEventListener('click', function () { show(b.getAttribute('data-v'), true); });
    b.addEventListener('keydown', function (e) {
      var k = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
      if (!k) return;
      e.preventDefault();
      var n = buttons[(i + k + buttons.length) % buttons.length];
      n.focus();
      n.click();
    });
  });
  show('all', false);
  bar.hidden = false;
});
