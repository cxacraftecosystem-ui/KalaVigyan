BP.figure('fig-mustard-oil', function (fig, kit) {
  'use strict';
  var bar = fig.querySelector('.mo-keys');
  var buttons = bar ? Array.prototype.slice.call(bar.querySelectorAll('button')) : [];
  if (!buttons.length) return;
  var words = { on: 'Oiled: a film of oil over the slip.', off: 'No oil: the slip’s surface open to scratches.' };
  function show(v, focus) {
    fig.setAttribute('data-oil', v);
    buttons.forEach(function (b) {
      var on = b.getAttribute('data-oil') === v;
      b.setAttribute('aria-pressed', String(on));
      b.tabIndex = on ? 0 : -1;
      if (on && focus) b.focus();
    });
  }
  buttons.forEach(function (b, i) {
    b.addEventListener('click', function () { show(b.getAttribute('data-oil'), false); kit.say(words[b.getAttribute('data-oil')]); });
    b.addEventListener('keydown', function (e) {
      var next = null;
      if (e.key === 'ArrowRight' || e.key === 'ArrowDown') next = buttons[(i + 1) % buttons.length];
      else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') next = buttons[(i + buttons.length - 1) % buttons.length];
      else if (e.key === 'Home') next = buttons[0];
      else if (e.key === 'End') next = buttons[buttons.length - 1];
      if (!next) return;
      e.preventDefault();
      show(next.getAttribute('data-oil'), true);
      kit.say(words[next.getAttribute('data-oil')]);
    });
  });
  show('on', false);
  bar.hidden = false;
});
