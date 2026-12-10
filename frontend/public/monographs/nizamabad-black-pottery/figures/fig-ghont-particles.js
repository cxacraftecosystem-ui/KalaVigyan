BP.figure('fig-ghont-particles', function (fig, kit) {
  'use strict';
  var bar = fig.querySelector('.gp-keys');
  var buttons = bar ? Array.prototype.slice.call(bar.querySelectorAll('button')) : [];
  if (!buttons.length) return;
  var words = {
    '1': 'Pass 1, the scraper: the wall as the turning leaves it, uneven and with no shine.',
    '2': 'Pass 2, the stone pressed on the turning pot: the surface smoothed, a first line of shine.',
    '3': 'Pass 3, the cloth: almost silken, a broader shine.',
    '4': 'Pass 4, the slip and the oil: a film of oil over the brown slip, the brightest shine.'
  };
  var current = null;
  function show(v, focus) {
    current = v;
    if (v) fig.setAttribute('data-st', v); else fig.removeAttribute('data-st');
    buttons.forEach(function (b, i) {
      var on = b.getAttribute('data-st') === v;
      b.setAttribute('aria-pressed', String(on));
      b.tabIndex = (on || (!v && i === 0)) ? 0 : -1;
      if (on && focus) b.focus();
    });
  }
  buttons.forEach(function (b, i) {
    b.addEventListener('click', function () {
      var v = b.getAttribute('data-st');
      if (current === v) { show(null, false); kit.say('All four passes shown.'); return; }
      show(v, false);
      kit.say(words[v]);
    });
    b.addEventListener('keydown', function (e) {
      var next = null;
      if (e.key === 'ArrowRight' || e.key === 'ArrowDown') next = buttons[(i + 1) % buttons.length];
      else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') next = buttons[(i + buttons.length - 1) % buttons.length];
      else if (e.key === 'Home') next = buttons[0];
      else if (e.key === 'End') next = buttons[buttons.length - 1];
      if (!next) return;
      e.preventDefault();
      show(next.getAttribute('data-st'), true);
      kit.say(words[next.getAttribute('data-st')]);
    });
  });
  show(null, false);
  bar.hidden = false;
});
