BP.figure('fig-close-the-lid', function (fig, kit) {
  'use strict';
  var buttons = Array.prototype.slice.call(fig.querySelectorAll('.an-ctl button'));
  var said = {
    open: 'Air let in: the smoke escapes through the open mouth, and the pots inside fire red.',
    sealed: 'Lid sealed with clay: the smoke stays in the matka, and the pots inside fire black.'
  };
  function show(state, announce) {
    fig.setAttribute('data-state', state);
    buttons.forEach(function (button) { button.setAttribute('aria-pressed', String(button.getAttribute('data-state') === state)); });
    if (announce) kit.say(said[state]);
  }
  buttons.forEach(function (button, index) {
    button.tabIndex = button.getAttribute('aria-pressed') === 'true' ? 0 : -1;
    button.addEventListener('click', function () { show(button.getAttribute('data-state'), true); });
    button.addEventListener('keydown', function (event) {
      var next = null;
      if (event.key === 'ArrowRight' || event.key === 'ArrowDown') next = buttons[(index + 1) % buttons.length];
      if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') next = buttons[(index + buttons.length - 1) % buttons.length];
      if (event.key === 'Home') next = buttons[0];
      if (event.key === 'End') next = buttons[buttons.length - 1];
      if (!next) return;
      event.preventDefault();
      buttons.forEach(function (b) { b.tabIndex = -1; });
      next.tabIndex = 0;
      next.focus();
    });
  });
});
