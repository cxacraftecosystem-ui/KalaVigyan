BP.figure('fig-reh-to-soda', function (fig, kit) {
  'use strict';
  var bar = fig.querySelector('.fig-key[role="toolbar"]');
  if (!bar) return;
  var buttons = Array.prototype.slice.call(bar.querySelectorAll('button[data-state]'));
  var words = {"then": "Then: reh, the salt crust of barren fields, and the records that name it.", "now": "Now: soda, and the records that name a soda.", "": "Both shown."};
  function show(value, said) {
    if (value) fig.setAttribute('data-state', value); else fig.removeAttribute('data-state');
    buttons.forEach(function (button) {
      var on = button.getAttribute('data-state') === value;
      button.setAttribute('aria-pressed', String(on));
      button.tabIndex = on || (!value && button === buttons[0]) ? 0 : -1;
    });
    if (said) kit.say(words[value] || words[''] || '');
  }
  buttons.forEach(function (button, index) {
    button.addEventListener('click', function () {
      var value = button.getAttribute('data-state');
      show(fig.getAttribute('data-state') === value ? '' : value, true);
    });
    button.addEventListener('keydown', function (event) {
      var step = 0;
      if (event.key === 'ArrowRight' || event.key === 'ArrowDown') step = 1;
      else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') step = -1;
      else if (event.key === 'Home') step = -index;
      else if (event.key === 'End') step = buttons.length - 1 - index;
      if (!step) return;
      event.preventDefault();
      buttons[(index + step + buttons.length) % buttons.length].focus();
    });
  });
  bar.hidden = false;
  show('', false);
});
