BP.figure('fig-two-clouds', function (fig, kit) {
  'use strict';
  var bar = fig.querySelector('.lt-keys');
  if (!bar) return;
  var buttons = Array.prototype.slice.call(bar.querySelectorAll('button'));
  var parts = Array.prototype.slice.call(fig.querySelectorAll('svg [data-part]'));
  function show(v, say) {
    parts.forEach(function (p) { p.classList.toggle('lt-dim', v !== 'all' && p.getAttribute('data-part') !== v); });
    buttons.forEach(function (b) {
      var on = b.getAttribute('data-v') === v;
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
      b.tabIndex = on ? 0 : -1;
      if (on && say) kit.say(b.getAttribute('data-say'));
    });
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
