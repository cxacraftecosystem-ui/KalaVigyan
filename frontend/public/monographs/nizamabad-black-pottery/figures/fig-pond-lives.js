BP.figure('fig-pond-lives', function (fig, kit) {
  'use strict';
  var bar = fig.querySelector('.fig-key[role="toolbar"]');
  if (!bar) return;
  var buttons = Array.prototype.slice.call(bar.querySelectorAll('button[data-state]'));
  var words = {"then": "Then: buffaloes and cows bathed in the pond and their feet worked the clay.", "now": "Now: pebbles, stones and polythene in the pond’s clay.", "fish": "Fish farm: the pond kept full for one to three years; no clay until it dries."};
  function show(value, said) {
    fig.setAttribute('data-state', value);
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
      show(value, true);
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
  show(fig.getAttribute('data-state') || buttons[0].getAttribute('data-state'), false);
});
